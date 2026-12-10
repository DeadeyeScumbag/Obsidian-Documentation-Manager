---
fileName: "[defaultTemplates.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/defaultTemplates.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
---
# getExistingDefaultTemplates
---
<!-- id:functionDescription -->
Retrieves the list of default templates that already exist in the workspace.
<!-- /id:functionDescription -->
<!-- odm:description-hash:846d663447deecf5e63ab3500e1dd6420bfea772ce1ffece43cd75a5dd36e7df -->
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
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
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;string[]&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to an array of existing default template filenames.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d9b37c4b4ef02415191b1bca350e1cc80d826537e348e05f736163c3811d082c -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// source: string (required) - The source directory containing the default templates.
// destination: string (required) - The destination directory in the workspace.
const result = await getExistingDefaultTemplates(source, destination);
// result: string[]
```
<!-- /id:example -->
<!-- odm:example-hash:cac755c80035106ef415c9c3d1b1cc649c587d9d3352b5a54909b397aa64b981 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDefaultTemplates`, `getWorkspaceTemplates`, `[...defaults.keys()]
    .filter((name) => existing.has(name))
    .map`, `[...defaults.keys()]
    .filter`, `defaults.keys`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e971d1b6027bddcfecc61a61dd820d1779a0b0fce84255621c63050a6da6691a -->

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


# createDefaultTemplates
---
<!-- id:functionDescription -->
Creates default templates in the workspace, optionally replacing existing ones.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5967505d274c6b8a6186e37bc9cd2e2a13965611f472b229ebd04cadb2b65be4 -->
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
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
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
<!-- id:propsTable.replaceExisting -->
<tr>
<!-- id:propsTable.replaceExisting.name -->
<td style="vertical-align: middle;"><code>replaceExisting</code></td>
<!-- /id:propsTable.replaceExisting.name -->
<!-- id:propsTable.replaceExisting.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.replaceExisting.type -->
<!-- id:propsTable.replaceExisting.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.replaceExisting.req -->
<!-- id:propsTable.replaceExisting.default -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.replaceExisting.default -->
<!-- id:propsTable.replaceExisting.desciption -->
<td style="vertical-align: middle;">Whether to replace existing templates with the same name.</td>
<!-- /id:propsTable.replaceExisting.desciption -->
</tr>
<!-- /id:propsTable.replaceExisting -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;number&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to the number of templates copied.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:d62a4adbeec47bb0a9c5f15e28407436ed0ed4709b90d27488e8b2f3321a739b -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// source: string (required) - The source directory containing the default templates.
// destination: string (required) - The destination directory in the workspace.
// replaceExisting: boolean (optional; default: false) - Whether to replace existing templates with the same name.
const result = await createDefaultTemplates(source, destination, replaceExisting);
// result: number
```
<!-- /id:example -->
<!-- odm:example-hash:c018d000404b9f967fd09a5086bbeb240a6be9097ff182e9511a26ba3de5c5bb -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getDefaultTemplates`, `fs.mkdir`, `fs.realpath`, `getWorkspaceTemplates`, `existing.get`, `path.join`, `path.relative`, `existing.has`, `path.dirname`, `fs.copyFile`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0125b3eb5aace3d5a4b7f5e89141f9f32b1aea134461da2a8427d1534e53c142 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The template directory is the default template source.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:886f5f7274ba2849eaca520bed61b671b38cf56226e3852645c28b28a3861546 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:fs/promises`, `node:path`, `node:fs`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:a2dfc5322fa8b03ab8cd09bda6ad863bcaf2e58907a8ff4d4ad4ff3b8a271b33 -->


---
<br>
<br>


# initializeDefaultTemplates
---
<!-- id:functionDescription -->
Restores missing default templates without changing existing workspace templates.
<!-- /id:functionDescription -->
<!-- odm:description-hash:470d35e9f4d7d8dc72284fe81283ce80d3510b80c23e1bd82d69449b721a173f -->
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
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;">The source directory containing the default templates.</td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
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
<td style="vertical-align: middle;">The destination directory in the workspace.</td>
<!-- /id:propsTable.destination.desciption -->
</tr>
<!-- /id:propsTable.destination -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the initialization is complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ab7262ddf4560d40f66cf6229632c121b596b6975e139987b4f4e5e50c8654bf -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// source: string (required) - The source directory containing the default templates.
// destination: string (required) - The destination directory in the workspace.
await initializeDefaultTemplates(source, destination);
```
<!-- /id:example -->
<!-- odm:example-hash:b8ad45498ba0745aca00f08e3a8e5f74ca73e3e1f6a6f34088e000f6150bc7b6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `createDefaultTemplates`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bdbf22d5b082c060bbb4dff9e264ae8d12e3a07e003d38750ca8c384b3a3c5c2 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `node:path`, `node:fs/promises`, `node:fs`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:06fb0f034b93437b7f08c5fb5c75c8294df4ab8a91e48e96cd0c7576a24d0c02 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJiMDE0ODc0YjE4MWVhOTMyZDQ2OTFmMWY0NmY1ZjE2ZTExMzUxM2FkMDg5ZWExN2U2M2Y0YjNiM2RlZmQyYjVjIiwic2VsZWN0ZWQiOiJiMDE0ODc0YjE4MWVhOTMyZDQ2OTFmMWY0NmY1ZjE2ZTExMzUxM2FkMDg5ZWExN2U2M2Y0YjNiM2RlZmQyYjVjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijg0NmQ2NjM0NDdkZWVjZjVlNjNhYjM1MDBlMWRkNjQyMGJmZWE3NzJjZTFmZmVjZTQzY2Q3NWE1ZGQzNmU3ZGYiLCJzZWxlY3RlZCI6Ijg0NmQ2NjM0NDdkZWVjZjVlNjNhYjM1MDBlMWRkNjQyMGJmZWE3NzJjZTFmZmVjZTQzY2Q3NWE1ZGQzNmU3ZGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMjk4Y2IxOWZjOWNhMzMxZGU5YzNmZWVlNmFjYTM4MDkxZmQ1M2M1NDA4OTBmYmY3NzYxNjE3MWFjZTUxNGIyIiwic2VsZWN0ZWQiOiIwMjk4Y2IxOWZjOWNhMzMxZGU5YzNmZWVlNmFjYTM4MDkxZmQ1M2M1NDA4OTBmYmY3NzYxNjE3MWFjZTUxNGIyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJzZWxlY3RlZCI6ImNmMzkzYTVkNzkwMDIxY2M2OTg5NzBiNmJiZWU4MjkzZWM3NDFlN2JhYmJkMWU0ZDk4YTIzNmI4ZjFjYWIxNmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiZDliMzdjNGI0ZWYwMjQxNTE5MWIxYmNhMzUwZTFjYzgwZDgyNjUzN2UzNDhlMDVmNzM2MTYzYzM4MTFkMDgyYyIsInNlbGVjdGVkIjoiZDliMzdjNGI0ZWYwMjQxNTE5MWIxYmNhMzUwZTFjYzgwZDgyNjUzN2UzNDhlMDVmNzM2MTYzYzM4MTFkMDgyYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjYWM3NTVjODAwMzUxMDZlZjQxNWM5YzNkMWIxY2M2NDljNTg3ZDlkMzM1MmI1YTU0OTA5YjM5N2FhNjRiOTgxIiwic2VsZWN0ZWQiOiJjYWM3NTVjODAwMzUxMDZlZjQxNWM5YzNkMWIxY2M2NDljNTg3ZDlkMzM1MmI1YTU0OTA5YjM5N2FhNjRiOTgxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlOTcxZDFiNjAyN2JkZGNmZWNjNjFhNjFkZDgyMGQxNzc5YTBiMGZjZTg0MjU1NjIxYzYzMDUwYTZkYTY2OTFhIiwic2VsZWN0ZWQiOiJlOTcxZDFiNjAyN2JkZGNmZWNjNjFhNjFkZDgyMGQxNzc5YTBiMGZjZTg0MjU1NjIxYzYzMDUwYTZkYTY2OTFhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0RXhpc3RpbmdEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRFeGlzdGluZ0RlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEV4aXN0aW5nRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTMyNjk4MmY5MjI1NjJjNzc5NTkxNGI2YTU2ZDljNGU2OWQwNmYxZTc0NjA5YzZmOTM5ZDBjNmZjZGQxZjNhNSIsInNlbGVjdGVkIjoiNTMyNjk4MmY5MjI1NjJjNzc5NTkxNGI2YTU2ZDljNGU2OWQwNmYxZTc0NjA5YzZmOTM5ZDBjNmZjZGQxZjNhNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTk2NzUwNWQyNzRjNmI4YTYxODZlMzdiYzljZDJlMmExMzk2NTYxMWY0NzJiMjI5ZWJkMDRjYWRiMmI2NWJlNCIsInNlbGVjdGVkIjoiNTk2NzUwNWQyNzRjNmI4YTYxODZlMzdiYzljZDJlMmExMzk2NTYxMWY0NzJiMjI5ZWJkMDRjYWRiMmI2NWJlNCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2OWNhNGE3MTQ0YmJhZDkwMDBkZjQ0ZGZlZDMzOWY1YTk3YWZhNDJiNDM1MDA5ZmUyYmRlOTdiYTBlNmU5NGQ2Iiwic2VsZWN0ZWQiOiI2OWNhNGE3MTQ0YmJhZDkwMDBkZjQ0ZGZlZDMzOWY1YTk3YWZhNDJiNDM1MDA5ZmUyYmRlOTdiYTBlNmU5NGQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsInNlbGVjdGVkIjoiYjhlN2FjM2E4MjBmYTA2Njc1YjdkODk1NWZkODk2M2U2ZGU0MjBkNjQ3OTU0MDU1N2EyZTgxMGYxMjUwYTk1NCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImQ2MmE0YWRiZWVjNDdiYjBhOWM1ZjE1ZTI4NDA3NDM2ZWQwZWQ0NzA5YjkwZDI3NDg4ZThiMmYzMzIxYTczOWIiLCJzZWxlY3RlZCI6ImQ2MmE0YWRiZWVjNDdiYjBhOWM1ZjE1ZTI4NDA3NDM2ZWQwZWQ0NzA5YjkwZDI3NDg4ZThiMmYzMzIxYTczOWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjMDE4ZDAwMDQwNGI5Zjk2N2ZkMDlhNTA4NmJiZWIyNDBhNmJlOTA5N2ZmMTgyZTk1MTFhMjZiYTNkZTVjNWJiIiwic2VsZWN0ZWQiOiJjMDE4ZDAwMDQwNGI5Zjk2N2ZkMDlhNTA4NmJiZWIyNDBhNmJlOTA5N2ZmMTgyZTk1MTFhMjZiYTNkZTVjNWJiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxMjViM2ViNWFhY2UzZDVhNGI3ZjVlODkxNDFmOWYzMmIxYWVhMTM0NDYxZGEyYTg0MjdkMTUzNGU1M2MxNDIiLCJzZWxlY3RlZCI6IjAxMjViM2ViNWFhY2UzZDVhNGI3ZjVlODkxNDFmOWYzMmIxYWVhMTM0NDYxZGEyYTg0MjdkMTUzNGU1M2MxNDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiI4ODZmNWY3Mjc0YmEyODQ5ZWFjYTUyMGJlZDYxYjY3MWIzOGNmNTYyMjZlMzg1MjY0NWMyOGIyOGEzODYxNTQ2Iiwic2VsZWN0ZWQiOiI4ODZmNWY3Mjc0YmEyODQ5ZWFjYTUyMGJlZDYxYjY3MWIzOGNmNTYyMjZlMzg1MjY0NWMyOGIyOGEzODYxNTQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmYXVsdFRlbXBsYXRlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYTJkZmM1MzIyZmE4YjAzYWI4Y2QwOWJkYTZhZDg2M2JjYWYyZTU4OTA3YThmZjRkNGFkNGZmM2I4YTI3MWIzMyIsInNlbGVjdGVkIjoiYTJkZmM1MzIyZmE4YjAzYWI4Y2QwOWJkYTZhZDg2M2JjYWYyZTU4OTA3YThmZjRkNGFkNGZmM2I4YTI3MWIzMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwic2VsZWN0ZWQiOiJjYzMyZDk4MGI5NzU2YTY1YjczMWFiNGNhMjRlOTRiMzhmOTk3ZjM0YzQ4M2I4OWZkMWE5MWM4ZWNiMDc4MzAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxNDc2YjE2MjhmYjY2MjYzOWJmYTg1MWZkNTE2MTFkYjdmNmRiZTNiNDI3ZDA0ZmExMjQ4MmZhNzcyZmM3NTA1Iiwic2VsZWN0ZWQiOiIxNDc2YjE2MjhmYjY2MjYzOWJmYTg1MWZkNTE2MTFkYjdmNmRiZTNiNDI3ZDA0ZmExMjQ4MmZhNzcyZmM3NTA1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDcwZDM1ZTlmNGQ3ZDhkYzcyMjg0ZmU4MTI4M2NlODBkMzUxMGI4MGMyM2UxYmQ4MmQ2OTQ0OWI3MjFhMTczZiIsInNlbGVjdGVkIjoiNDcwZDM1ZTlmNGQ3ZDhkYzcyMjg0ZmU4MTI4M2NlODBkMzUxMGI4MGMyM2UxYmQ4MmQ2OTQ0OWI3MjFhMTczZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDI5OGNiMTlmYzljYTMzMWRlOWMzZmVlZTZhY2EzODA5MWZkNTNjNTQwODkwZmJmNzc2MTYxNzFhY2U1MTRiMiIsInNlbGVjdGVkIjoiMDI5OGNiMTlmYzljYTMzMWRlOWMzZmVlZTZhY2EzODA5MWZkNTNjNTQwODkwZmJmNzc2MTYxNzFhY2U1MTRiMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYWI3MjYyZGRmNDU2MGQ0MGY2NmNmNjIyOTYzMmMxMjFiNTk2YjY5NzVlMTM5OTg3YjRmNGU1ZTUwYzg2NTRiZiIsInNlbGVjdGVkIjoiYWI3MjYyZGRmNDU2MGQ0MGY2NmNmNjIyOTYzMmMxMjFiNTk2YjY5NzVlMTM5OTg3YjRmNGU1ZTUwYzg2NTRiZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYjhhZDQ1NDk4YmEwNzQ1YWNhMDBmMDhlM2E4ZTVmNzRjYTczZTNlMWY2YTZmMzQwODhlMDAwZjYxNTBiYzdiNiIsInNlbGVjdGVkIjoiYjhhZDQ1NDk4YmEwNzQ1YWNhMDBmMDhlM2E4ZTVmNzRjYTczZTNlMWY2YTZmMzQwODhlMDAwZjYxNTBiYzdiNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEZWZhdWx0VGVtcGxhdGVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJkYmYyMmQ1YjA4MmMwNjBiYmI0ZGZmOWUyNjRhZThkMTJlM2EwN2UwMDNkMzg3NTBjYThjMzg0YjNhM2M1YzIiLCJzZWxlY3RlZCI6ImJkYmYyMmQ1YjA4MmMwNjBiYmI0ZGZmOWUyNjRhZThkMTJlM2EwN2UwMDNkMzg3NTBjYThjMzg0YjNhM2M1YzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGVmYXVsdFRlbXBsYXRlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURlZmF1bHRUZW1wbGF0ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjA2ZmIwZjAzNGI5MzQzN2I3ZjA4YzVmYjVjNzVjODI5NGRmNGFiOGE5MWU0OGU5NmNkMGM3NTc2YTI0ZDBjMDIiLCJzZWxlY3RlZCI6IjA2ZmIwZjAzNGI5MzQzN2I3ZjA4YzVmYjVjNzVjODI5NGRmNGFiOGE5MWU0OGU5NmNkMGM3NTc2YTI0ZDBjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGVmYXVsdFRlbXBsYXRlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
