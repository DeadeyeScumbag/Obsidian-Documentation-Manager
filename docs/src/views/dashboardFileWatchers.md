---
fileName: "[dashboardFileWatchers.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardFileWatchers.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# DashboardFileWatchers.updateDoc
---
<!-- id:functionDescription -->
Updates the documentation and health root watchers.
<!-- /id:functionDescription -->
<!-- odm:description-hash:54eaae3592427d0e347678be722103323dfc2c8bcac52ad8c2496ae7bf02ab48 -->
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
<td style="vertical-align: middle;">The root directory for documentation files.</td>
<!-- /id:propsTable.docRoot.desciption -->
</tr>
<!-- /id:propsTable.docRoot -->
<!-- id:propsTable.healthRoot -->
<tr>
<!-- id:propsTable.healthRoot.name -->
<td style="vertical-align: middle;"><code>healthRoot</code></td>
<!-- /id:propsTable.healthRoot.name -->
<!-- id:propsTable.healthRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.healthRoot.type -->
<!-- id:propsTable.healthRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.healthRoot.req -->
<!-- id:propsTable.healthRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.healthRoot.default -->
<!-- id:propsTable.healthRoot.desciption -->
<td style="vertical-align: middle;">The root directory for health files.</td>
<!-- /id:propsTable.healthRoot.desciption -->
</tr>
<!-- /id:propsTable.healthRoot -->
<!-- id:propsTable.invalidateRoot -->
<tr>
<!-- id:propsTable.invalidateRoot.name -->
<td style="vertical-align: middle;"><code>invalidateRoot</code></td>
<!-- /id:propsTable.invalidateRoot.name -->
<!-- id:propsTable.invalidateRoot.type -->
<td style="vertical-align: middle; text-align: center;"><code>(uri: vscode.Uri, refreshProperties?: boolean, linksChanged?: boolean) => void</code></td>
<!-- /id:propsTable.invalidateRoot.type -->
<!-- id:propsTable.invalidateRoot.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.invalidateRoot.req -->
<!-- id:propsTable.invalidateRoot.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.invalidateRoot.default -->
<!-- id:propsTable.invalidateRoot.desciption -->
<td style="vertical-align: middle;">A callback function to invalidate the root when changes are detected.</td>
<!-- /id:propsTable.invalidateRoot.desciption -->
</tr>
<!-- /id:propsTable.invalidateRoot -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: boolean
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A boolean indicating whether the watchers were updated.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f9372a5859e84f7993a41319373c216bb7cdf8ccaa1ff6149985aff3b3241035 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
const result = instance.updateDoc(docRoot, healthRoot, invalidateRoot);
// result: boolean
```
<!-- /id:example -->
<!-- odm:example-hash:b2ac1dc6ee0578fb843b42951b4c0d899f9dc58f41b0c5e78963baf807e833b0 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.rootWatcher?.dispose`, `vscode.workspace.createFileSystemWatcher`, `this.rootWatcher.onDidCreate`, `this.rootWatcher.onDidChange`, `this.rootWatcher.onDidDelete`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7f2f6182997f9b39b11ec51b46edb02f89f1248ac29b19fde0ef06dfbd7d403f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# DashboardFileWatchers.updateSources
---
<!-- id:functionDescription -->
Updates the source watchers based on the provided roots.
<!-- /id:functionDescription -->
<!-- odm:description-hash:19deaa2ab539f45a4791d7c16ee479f21c867ff43c9a3ee99f7115011379671b -->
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
<!-- id:propsTable.getRoots -->
<tr>
<!-- id:propsTable.getRoots.name -->
<td style="vertical-align: middle;"><code>getRoots</code></td>
<!-- /id:propsTable.getRoots.name -->
<!-- id:propsTable.getRoots.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => string[]</code></td>
<!-- /id:propsTable.getRoots.type -->
<!-- id:propsTable.getRoots.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.getRoots.req -->
<!-- id:propsTable.getRoots.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.getRoots.default -->
<!-- id:propsTable.getRoots.desciption -->
<td style="vertical-align: middle;">A function that returns the current source roots.</td>
<!-- /id:propsTable.getRoots.desciption -->
</tr>
<!-- /id:propsTable.getRoots -->
<!-- id:propsTable.invalidateSource -->
<tr>
<!-- id:propsTable.invalidateSource.name -->
<td style="vertical-align: middle;"><code>invalidateSource</code></td>
<!-- /id:propsTable.invalidateSource.name -->
<!-- id:propsTable.invalidateSource.type -->
<td style="vertical-align: middle; text-align: center;"><code>(uri: vscode.Uri) => void</code></td>
<!-- /id:propsTable.invalidateSource.type -->
<!-- id:propsTable.invalidateSource.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.invalidateSource.req -->
<!-- id:propsTable.invalidateSource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.invalidateSource.default -->
<!-- id:propsTable.invalidateSource.desciption -->
<td style="vertical-align: middle;">A callback function to invalidate a source when changes are detected.</td>
<!-- /id:propsTable.invalidateSource.desciption -->
</tr>
<!-- /id:propsTable.invalidateSource -->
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
instance.updateSources(getRoots, invalidateSource);
```
<!-- /id:example -->
<!-- odm:example-hash:fd166a0beae08a1b770ec85e38dfe0b92c8483c33a15fef0f5f1523f4f4585e6 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `watcher.dispose`, `getRoots().map`, `getRoots`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bd33689086c6c2d8d042ccd06cd858798936570bfbea3a081a7af767310ca0e8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../config/sourceEntries`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:db351040cb8f61b35b84c79d93cc1607d99352de471ea34b3932294ca5eab64d -->



---
<br>
<br>


# DashboardFileWatchers.updateManifests
---
<!-- id:functionDescription -->
Updates the manifest watchers for the specified paths.
<!-- /id:functionDescription -->
<!-- odm:description-hash:426d73b6720a92ae8fe8d23d32b1392cefa93a118088d60f36db7ba09b96a04f -->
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
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.paths.type -->
<!-- id:propsTable.paths.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.paths.req -->
<!-- id:propsTable.paths.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.paths.default -->
<!-- id:propsTable.paths.desciption -->
<td style="vertical-align: middle;">The paths to the manifest files to watch.</td>
<!-- /id:propsTable.paths.desciption -->
</tr>
<!-- /id:propsTable.paths -->
<!-- id:propsTable.invalidate -->
<tr>
<!-- id:propsTable.invalidate.name -->
<td style="vertical-align: middle;"><code>invalidate</code></td>
<!-- /id:propsTable.invalidate.name -->
<!-- id:propsTable.invalidate.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.invalidate.type -->
<!-- id:propsTable.invalidate.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.invalidate.req -->
<!-- id:propsTable.invalidate.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.invalidate.default -->
<!-- id:propsTable.invalidate.desciption -->
<td style="vertical-align: middle;">A callback function to invalidate the manifest when changes are detected.</td>
<!-- /id:propsTable.invalidate.desciption -->
</tr>
<!-- /id:propsTable.invalidate -->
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
instance.updateManifests(paths, invalidate);
```
<!-- /id:example -->
<!-- odm:example-hash:865f2b3cffda7194a60be7d091d92f31eb9cd721ee746a4a7ae46ccf3982135b -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `watcher.dispose`, `paths.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9dc0299500cbaddab4dc8e523a53c473002d0ba69fe58c108c503854bc90f1c9 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:3c65f65e58bb649fd02ff7249fcce0b35d36fa0d5efe1917d60b8feec60e8506 -->



---
<br>
<br>


# DashboardFileWatchers.disposeDoc
---
<!-- id:functionDescription -->
Disposes of the documentation root watcher.
<!-- /id:functionDescription -->
<!-- odm:description-hash:311ba0fdd240fdc1ddaf301b3c9c66f087bc2c69ebcec39c82b9ba6d2961f570 -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace `instance` with an existing class instance.
instance.disposeDoc();
```
<!-- /id:example -->
<!-- odm:example-hash:58719ea8beb15f308ee17531d351c6e6f730471689b52aaf73e5ac45399c8e62 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `this.rootWatcher?.dispose`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:14f04b7f589b3bf493920fc17139c1fb290885c8e4a9cd3c5037ebc3a3d3abb1 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>


# DashboardFileWatchers.disposeSources
---
<!-- id:functionDescription -->
Disposes of the source and manifest watchers.
<!-- /id:functionDescription -->
<!-- odm:description-hash:5566d2b22ec386bd81ef4fd0030047535257b62e36b14de37b4f68239f514b9f -->

<!-- id:returns -->
### Returns: void
<!-- /id:returns -->
<!-- id:example -->
### Usage example

```ts
// Replace `instance` with an existing class instance.
instance.disposeSources();
```
<!-- /id:example -->
<!-- odm:example-hash:aec2f5e856d433e341247601f21e66ef324fc45288ec6c43eea9f4777f534b53 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `watcher.dispose`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:507b1d9909f68771ac07c1cb37d244fc8c0665e97ac47193c374dd4e6cb5b320 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:bd5214c9a69f847d669ca6205e1318ffd735368b1355bb270667efcff10cc0f7 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjdmZTVhNDE0YjFmMzNhOTJmMWIwMGNkYjcxMTFmYjA2N2UwMjkyZjM0YzQ3Njc3NWUzZjNjODc4OTI3MmNiOCIsInNlbGVjdGVkIjoiZjdmZTVhNDE0YjFmMzNhOTJmMWIwMGNkYjcxMTFmYjA2N2UwMjkyZjM0YzQ3Njc3NWUzZjNjODc4OTI3MmNiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTRlYWFlMzU5MjQyN2QwZTM0NzY3OGJlNzIyMTAzMzIzZGZjMmM4YmNhYzUyYWQ4YzI0OTZhZTdiZjAyYWI0OCIsInNlbGVjdGVkIjoiNTRlYWFlMzU5MjQyN2QwZTM0NzY3OGJlNzIyMTAzMzIzZGZjMmM4YmNhYzUyYWQ4YzI0OTZhZTdiZjAyYWI0OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxYWM2OTVkNTM1M2I0YjYyN2M4OTBkZTIxN2RhM2VhMWQ2Y2JjZjdmNGM2OWEyMWI1YmYzNTY4Y2U2MDhhNGExIiwic2VsZWN0ZWQiOiIxYWM2OTVkNTM1M2I0YjYyN2M4OTBkZTIxN2RhM2VhMWQ2Y2JjZjdmNGM2OWEyMWI1YmYzNTY4Y2U2MDhhNGExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY5MzcyYTU4NTllODRmNzk5M2E0MTMxOTM3M2MyMTZiYjdjZGY4Y2NhYTFmZjYxNDk5ODVhZmYzYjMyNDEwMzUiLCJzZWxlY3RlZCI6ImY5MzcyYTU4NTllODRmNzk5M2E0MTMxOTM3M2MyMTZiYjdjZGY4Y2NhYTFmZjYxNDk5ODVhZmYzYjMyNDEwMzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMmFjMWRjNmVlMDU3OGZiODQzYjQyOTUxYjRjMGQ4OTlmOWRjNThmNDFiMGM1ZTc4OTYzYmFmODA3ZTgzM2IwIiwic2VsZWN0ZWQiOiJiMmFjMWRjNmVlMDU3OGZiODQzYjQyOTUxYjRjMGQ4OTlmOWRjNThmNDFiMGM1ZTc4OTYzYmFmODA3ZTgzM2IwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjdmMmY2MTgyOTk3ZjliMzliMTFlYzUxYjQ2ZWRiMDJmODlmMTI0OGFjMjliMTlmZGUwZWYwNmRmYmQ3ZDQwM2YiLCJzZWxlY3RlZCI6IjdmMmY2MTgyOTk3ZjliMzliMTFlYzUxYjQ2ZWRiMDJmODlmMTI0OGFjMjliMTlmZGUwZWYwNmRmYmQ3ZDQwM2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJkMDIzMTY2ZDE0YjgyNTIzZWFkNzRlYTUyZjc1MDIxZDczNzk4ZDU0Y2MxMDFjNmZkMTlkMzcxZDRmY2I0YTI2Iiwic2VsZWN0ZWQiOiJkMDIzMTY2ZDE0YjgyNTIzZWFkNzRlYTUyZjc1MDIxZDczNzk4ZDU0Y2MxMDFjNmZkMTlkMzcxZDRmY2I0YTI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMTlkZWFhMmFiNTM5ZjQ1YTQ3OTFkN2MxNmVlNDc5ZjIxYzg2N2ZmNDNjOWEzZWU5OWY3MTE1MDExMzc5NjcxYiIsInNlbGVjdGVkIjoiMTlkZWFhMmFiNTM5ZjQ1YTQ3OTFkN2MxNmVlNDc5ZjIxYzg2N2ZmNDNjOWEzZWU5OWY3MTE1MDExMzc5NjcxYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiYzQwYzYyNzhmZmI1MjYzNWQyZWNkMDlhOTE1ODg0NzMzMWRkOWFmMGJhMzQ2NzMwMWMyNjBlZDE5NWE0M2FiYSIsInNlbGVjdGVkIjoiYzQwYzYyNzhmZmI1MjYzNWQyZWNkMDlhOTE1ODg0NzMzMWRkOWFmMGJhMzQ2NzMwMWMyNjBlZDE5NWE0M2FiYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiZmQxNjZhMGJlYWUwOGExYjc3MGVjODVlMzhkZmUwYjkyYzg0ODNjMzNhMTVmZWYwZjVmMTUyM2Y0ZjQ1ODVlNiIsInNlbGVjdGVkIjoiZmQxNjZhMGJlYWUwOGExYjc3MGVjODVlMzhkZmUwYjkyYzg0ODNjMzNhMTVmZWYwZjVmMTUyM2Y0ZjQ1ODVlNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJkMzM2ODkwODZjNmMyZDhkMDQyY2NkMDZjZDg1ODc5ODkzNjU3MGJmYmVhM2EwODFhN2FmNzY3MzEwY2EwZTgiLCJzZWxlY3RlZCI6ImJkMzM2ODkwODZjNmMyZDhkMDQyY2NkMDZjZDg1ODc5ODkzNjU3MGJmYmVhM2EwODFhN2FmNzY3MzEwY2EwZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImRiMzUxMDQwY2I4ZjYxYjM1Yjg0Yzc5ZDkzY2MxNjA3ZDk5MzUyZGU0NzFlYTM0YjM5MzIyOTRjYTVlYWI2NGQiLCJzZWxlY3RlZCI6ImRiMzUxMDQwY2I4ZjYxYjM1Yjg0Yzc5ZDkzY2MxNjA3ZDk5MzUyZGU0NzFlYTM0YjM5MzIyOTRjYTVlYWI2NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGUyZjBiODc3OWQyNjc0MTc2N2NkMTliZTViYjRjNDYzOTZkYzMzMWQxNzcyMTA4NTI3YTZhZjIzYTRhOTFkMiIsInNlbGVjdGVkIjoiMGUyZjBiODc3OWQyNjc0MTc2N2NkMTliZTViYjRjNDYzOTZkYzMzMWQxNzcyMTA4NTI3YTZhZjIzYTRhOTFkMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNDI2ZDczYjY3MjBhOTJhZThmZThkMjNkMzJiMTM5MmNlZmE5M2ExMTgwODhkNjBmMzZkYjdiYTA5Yjk2YTA0ZiIsInNlbGVjdGVkIjoiNDI2ZDczYjY3MjBhOTJhZThmZThkMjNkMzJiMTM5MmNlZmE5M2ExMTgwODhkNjBmMzZkYjdiYTA5Yjk2YTA0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0NTJiNTA4NzE3N2FhMGZiZDIzMmI4ZmUwMGI5NzUyNjZmNzRmMzVlMThjNzFiNjY5MDExYzAyYjgzMTI0ZTJkIiwic2VsZWN0ZWQiOiI0NTJiNTA4NzE3N2FhMGZiZDIzMmI4ZmUwMGI5NzUyNjZmNzRmMzVlMThjNzFiNjY5MDExYzAyYjgzMTI0ZTJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg2NWYyYjNjZmZkYTcxOTRhNjBiZTdkMDkxZDkyZjMxZWI5Y2Q3MjFlZTc0NmE0YTdhZTQ2Y2NmMzk4MjEzNWIiLCJzZWxlY3RlZCI6Ijg2NWYyYjNjZmZkYTcxOTRhNjBiZTdkMDkxZDkyZjMxZWI5Y2Q3MjFlZTc0NmE0YTdhZTQ2Y2NmMzk4MjEzNWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWRjMDI5OTUwMGNiYWRkYWI0ZGM4ZTUyM2E1M2M0NzMwMDJkMGJhNjlmZTU4YzEwOGM1MDM4NTRiYzkwZjFjOSIsInNlbGVjdGVkIjoiOWRjMDI5OTUwMGNiYWRkYWI0ZGM4ZTUyM2E1M2M0NzMwMDJkMGJhNjlmZTU4YzEwOGM1MDM4NTRiYzkwZjFjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzYzY1ZjY1ZTU4YmI2NDlmZDAyZmY3MjQ5ZmNjZTBiMzVkMzZmYTBkNWVmZTE5MTdkNjBiOGZlZWM2MGU4NTA2Iiwic2VsZWN0ZWQiOiIzYzY1ZjY1ZTU4YmI2NDlmZDAyZmY3MjQ5ZmNjZTBiMzVkMzZmYTBkNWVmZTE5MTdkNjBiOGZlZWM2MGU4NTA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImEyZTMxNTYzMDc4ZWY4Mjc2Mjg3MzRiYWY2ZTg5NGRlNWM0NTIyY2Q4M2JlNjJhZmM5ZDI3NTI2NGExMDhjYmEiLCJzZWxlY3RlZCI6ImEyZTMxNTYzMDc4ZWY4Mjc2Mjg3MzRiYWY2ZTg5NGRlNWM0NTIyY2Q4M2JlNjJhZmM5ZDI3NTI2NGExMDhjYmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzMTFiYTBmZGQyNDBmZGMxZGRhZjMwMWIzYzljNjZmMDg3YmMyYzY5ZWJjZWMzOWM4MmI5YmE2ZDI5NjFmNTcwIiwic2VsZWN0ZWQiOiIzMTFiYTBmZGQyNDBmZGMxZGRhZjMwMWIzYzljNjZmMDg3YmMyYzY5ZWJjZWMzOWM4MmI5YmE2ZDI5NjFmNTcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1ODcxOWVhOGJlYjE1ZjMwOGVlMTc1MzFkMzUxYzZlNmY3MzA0NzE2ODliNTJhYWY3M2U1YWM0NTM5OWM4ZTYyIiwic2VsZWN0ZWQiOiI1ODcxOWVhOGJlYjE1ZjMwOGVlMTc1MzFkMzUxYzZlNmY3MzA0NzE2ODliNTJhYWY3M2U1YWM0NTM5OWM4ZTYyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMTRmMDRiN2Y1ODliM2JmNDkzOTIwZmMxNzEzOWMxZmIyOTA4ODVjOGU0YTljZDNjNTAzN2ViYzNhM2QzYWJiMSIsInNlbGVjdGVkIjoiMTRmMDRiN2Y1ODliM2JmNDkzOTIwZmMxNzEzOWMxZmIyOTA4ODVjOGU0YTljZDNjNTAzN2ViYzNhM2QzYWJiMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjUxMDRlNWRkZGNlZDcwNzljNzdjNDZjZTY2MThjZjVkMWQ3NzcxOTA2NjBjMjQ0ZDg4NGVhYTY5OWNhNzVhODAiLCJzZWxlY3RlZCI6IjUxMDRlNWRkZGNlZDcwNzljNzdjNDZjZTY2MThjZjVkMWQ3NzcxOTA2NjBjMjQ0ZDg4NGVhYTY5OWNhNzVhODAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTU2NmQyYjIyZWMzODZiZDgxZWY0ZmQwMDMwMDQ3NTM1MjU3YjYyZTM2YjE0ZGUzN2I0ZjY4MjM5ZjUxNGI5ZiIsInNlbGVjdGVkIjoiNTU2NmQyYjIyZWMzODZiZDgxZWY0ZmQwMDMwMDQ3NTM1MjU3YjYyZTM2YjE0ZGUzN2I0ZjY4MjM5ZjUxNGI5ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFlYzJmNWU4NTZkNDMzZTM0MTI0NzYwMWYyMWU2NmVmMzI0ZmM0NTI4OGVjNmM0M2VlYTlmNDc3N2Y1MzRiNTMiLCJzZWxlY3RlZCI6ImFlYzJmNWU4NTZkNDMzZTM0MTI0NzYwMWYyMWU2NmVmMzI0ZmM0NTI4OGVjNmM0M2VlYTlmNDc3N2Y1MzRiNTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUwN2IxZDk5MDlmNjg3NzFhYzA3YzFjYjM3ZDI0NGZjOGMwNjY1ZTk3YWM0NzE5M2MzNzRkZDRlNmNiNWIzMjAiLCJzZWxlY3RlZCI6IjUwN2IxZDk5MDlmNjg3NzFhYzA3YzFjYjM3ZDI0NGZjOGMwNjY1ZTk3YWM0NzE5M2MzNzRkZDRlNmNiNWIzMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
