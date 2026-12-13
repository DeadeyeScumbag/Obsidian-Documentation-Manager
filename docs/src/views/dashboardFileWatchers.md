---
fileName: "[dashboardFileWatchers.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardFileWatchers.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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
<!-- id:function-returnDetails -->
Needs review.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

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

<!-- odm:excluded-functions:W1siRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb24iLCIjIERhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2N1bWVudGF0aW9uXG4tLS1cbjwhLS0gaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cblVwZGF0ZXMgdGhlIGRvY3VtZW50YXRpb24gYW5kIGhlYWx0aCByb290IHdhdGNoZXJzLlxuPCEtLSAvaWQ6ZnVuY3Rpb25EZXNjcmlwdGlvbiAtLT5cbjwhLS0gb2RtOmRlc2NyaXB0aW9uLWhhc2g6NTRlYWFlMzU5MjQyN2QwZTM0NzY3OGJlNzIyMTAzMzIzZGZjMmM4YmNhYzUyYWQ4YzI0OTZhZTdiZjAyYWI0OCAtLT5cbiMjIEFyZ3VtZW50c1xuLS0tXG48IS0tIGlkOmV4dGVuZHMgLS0-XG5cbjwhLS0gL2lkOmV4dGVuZHMgLS0-XG48IS0tIGlkOnByb3BzVGFibGUgLS0-XG48dGFibGU-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyIC0tPlxuPHRyPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5uYW1lIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5OYW1lPC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLm5hbWUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLnR5cGUgLS0-XG48dGggc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-VHlwZTwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5SZXF1aXJlZDwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5yZXF1aXJlZCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFkZXIuZGVmYXVsdCAtLT5cbjx0aCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj5EZWZhdWx0PC90aD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhZGVyLmRlZmF1bHQgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhZGVyLmRlc2NyaXB0aW9uIC0tPlxuPHRoIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj5EZXNjcmlwdGlvbjwvdGg-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlci5kZXNjcmlwdGlvbiAtLT5cbjwvdHI-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmhlYWRlciAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5kb2N1bWVudGF0aW9uUm9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-c3RyaW5nPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmRvY3VtZW50YXRpb25Sb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPlRoZSByb290IGRpcmVjdG9yeSBmb3IgZG9jdW1lbnRhdGlvbiBmaWxlcy48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5kb2N1bWVudGF0aW9uUm9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuZG9jdW1lbnRhdGlvblJvb3QgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhbHRoUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5oZWFsdGhSb290Lm5hbWUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPjxjb2RlPmhlYWx0aFJvb3Q8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWx0aFJvb3QudHlwZSAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7IHRleHQtYWxpZ246IGNlbnRlcjtcIj48Y29kZT5zdHJpbmc8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdC50eXBlIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWx0aFJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdC5yZXEgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaGVhbHRoUm9vdC5kZWZhdWx0IC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPi08L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmhlYWx0aFJvb3QuZGVzY2lwdGlvbiAtLT5cbjx0ZCBzdHlsZT1cInZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XCI-VGhlIHJvb3QgZGlyZWN0b3J5IGZvciBoZWFsdGggZmlsZXMuPC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdC5kZXNjaXB0aW9uIC0tPlxuPC90cj5cbjwhLS0gL2lkOnByb3BzVGFibGUuaGVhbHRoUm9vdCAtLT5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5pbnZhbGlkYXRlUm9vdCAtLT5cbjx0cj5cbjwhLS0gaWQ6cHJvcHNUYWJsZS5pbnZhbGlkYXRlUm9vdC5uYW1lIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTtcIj48Y29kZT5pbnZhbGlkYXRlUm9vdDwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5pbnZhbGlkYXRlUm9vdC5uYW1lIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmludmFsaWRhdGVSb290LnR5cGUgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-KHVyaTogdnNjb2RlLlVyaSwgcmVmcmVzaFByb3BlcnRpZXM_OiBib29sZWFuLCBsaW5rc0NoYW5nZWQ_OiBib29sZWFuKSA9PiB2b2lkPC9jb2RlPjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmludmFsaWRhdGVSb290LnR5cGUgLS0-XG48IS0tIGlkOnByb3BzVGFibGUuaW52YWxpZGF0ZVJvb3QucmVxIC0tPlxuPHRkIHN0eWxlPVwidmVydGljYWwtYWxpZ246IG1pZGRsZTsgdGV4dC1hbGlnbjogY2VudGVyO1wiPjxjb2RlPnRydWU8L2NvZGU-PC90ZD5cbjwhLS0gL2lkOnByb3BzVGFibGUuaW52YWxpZGF0ZVJvb3QucmVxIC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmludmFsaWRhdGVSb290LmRlZmF1bHQgLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlOyB0ZXh0LWFsaWduOiBjZW50ZXI7XCI-PGNvZGU-LTwvY29kZT48L3RkPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5pbnZhbGlkYXRlUm9vdC5kZWZhdWx0IC0tPlxuPCEtLSBpZDpwcm9wc1RhYmxlLmludmFsaWRhdGVSb290LmRlc2NpcHRpb24gLS0-XG48dGQgc3R5bGU9XCJ2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO1wiPkEgY2FsbGJhY2sgZnVuY3Rpb24gdG8gaW52YWxpZGF0ZSB0aGUgcm9vdCB3aGVuIGNoYW5nZXMgYXJlIGRldGVjdGVkLjwvdGQ-XG48IS0tIC9pZDpwcm9wc1RhYmxlLmludmFsaWRhdGVSb290LmRlc2NpcHRpb24gLS0-XG48L3RyPlxuPCEtLSAvaWQ6cHJvcHNUYWJsZS5pbnZhbGlkYXRlUm9vdCAtLT5cbjwvdGFibGU-XG48IS0tIC9pZDpwcm9wc1RhYmxlIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogYm9vbGVhblxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbkEgYm9vbGVhbiBpbmRpY2F0aW5nIHdoZXRoZXIgdGhlIHdhdGNoZXJzIHdlcmUgdXBkYXRlZC5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmY5MzcyYTU4NTllODRmNzk5M2E0MTMxOTM3M2MyMTZiYjdjZGY4Y2NhYTFmZjYxNDk5ODVhZmYzYjMyNDEwMzUgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGFyZ3VtZW50IHBsYWNlaG9sZGVycyB3aXRoIHZhbHVlcyBmcm9tIHlvdXIgYXBwbGljYXRpb24uXG4vLyBSZXBsYWNlIGBpbnN0YW5jZWAgd2l0aCBhbiBleGlzdGluZyBjbGFzcyBpbnN0YW5jZS5cbmNvbnN0IHJlc3VsdCA9IGluc3RhbmNlLnVwZGF0ZURvY3VtZW50YXRpb24oZG9jdW1lbnRhdGlvblJvb3QsIGhlYWx0aFJvb3QsIGludmFsaWRhdGVSb290KTtcbi8vIHJlc3VsdDogYm9vbGVhblxuYGBgXG48IS0tIC9pZDpleGFtcGxlIC0tPlxuPCEtLSBvZG06ZXhhbXBsZS1oYXNoOjg4YzUzN2E2OTFlMzMxNThlNzkyZTdhZGUwMDA5YThiNTgzOTlmOTYwOGYyZWNiZjQ0MGQ4Njk2ZmIxNmIwNDAgLS0-XG5cbiMjIyBTaWRlIGVmZmVjdHNcblxuPCEtLSBpZDpmdW5jdGlvbi1zaWRlRWZmZWN0cyAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgY2FsbHM6IGB0aGlzLnJvb3RXYXRjaGVyPy5kaXNwb3NlYCwgYHZzY29kZS53b3Jrc3BhY2UuY3JlYXRlRmlsZVN5c3RlbVdhdGNoZXJgLCBgdGhpcy5yb290V2F0Y2hlci5vbkRpZENyZWF0ZWAsIGB0aGlzLnJvb3RXYXRjaGVyLm9uRGlkQ2hhbmdlYCwgYHRoaXMucm9vdFdhdGNoZXIub25EaWREZWxldGVgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czo3ZjJmNjE4Mjk5N2Y5YjM5YjExZWM1MWI0NmVkYjAyZjg5ZjEyNDhhYzI5YjE5ZmRlMGVmMDZkZmJkN2Q0MDNmIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYHZzY29kZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl0sWyJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY3VtZW50YXRpb24iLCIjIERhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblxuLS0tXG48IS0tIGlkOmZ1bmN0aW9uRGVzY3JpcHRpb24gLS0-XG5EaXNwb3NlcyBvZiB0aGUgZG9jdW1lbnRhdGlvbiByb290IHdhdGNoZXIuXG48IS0tIC9pZDpmdW5jdGlvbkRlc2NyaXB0aW9uIC0tPlxuPCEtLSBvZG06ZGVzY3JpcHRpb24taGFzaDozMTFiYTBmZGQyNDBmZGMxZGRhZjMwMWIzYzljNjZmMDg3YmMyYzY5ZWJjZWMzOWM4MmI5YmE2ZDI5NjFmNTcwIC0tPlxuXG48IS0tIGlkOnJldHVybnMgLS0-XG4jIyMgUmV0dXJuczogdm9pZFxuPCEtLSAvaWQ6cmV0dXJucyAtLT5cbjwhLS0gaWQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlscyAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLXJldHVybkRldGFpbHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzOmMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIgLS0-XG5cbjwhLS0gaWQ6ZXhhbXBsZSAtLT5cbiMjIyBVc2FnZSBleGFtcGxlXG5cbmBgYHRzXG4vLyBSZXBsYWNlIGBpbnN0YW5jZWAgd2l0aCBhbiBleGlzdGluZyBjbGFzcyBpbnN0YW5jZS5cbmluc3RhbmNlLmRpc3Bvc2VEb2N1bWVudGF0aW9uKCk7XG5gYGBcbjwhLS0gL2lkOmV4YW1wbGUgLS0-XG48IS0tIG9kbTpleGFtcGxlLWhhc2g6ZTk3NGE5OGI4YjE3OTU4NzRiYjcxZTZiODdhNDQ0YTI0OTYzOGU0YmVmN2U3NzYxMTBmMTkwYjM3Zjc5N2Q4NCAtLT5cblxuIyMjIFNpZGUgZWZmZWN0c1xuXG48IS0tIGlkOmZ1bmN0aW9uLXNpZGVFZmZlY3RzIC0tPlxuTmVlZHMgcmV2aWV3LiBPYnNlcnZlZCBjYWxsczogYHRoaXMucm9vdFdhdGNoZXI_LmRpc3Bvc2VgLlxuPCEtLSAvaWQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHMgLS0-XG48IS0tIG9kbTpmdW5jdGlvbi1kZXRhaWwtaGFzaDpmdW5jdGlvbi1zaWRlRWZmZWN0czoxNGYwNGI3ZjU4OWIzYmY0OTM5MjBmYzE3MTM5YzFmYjI5MDg4NWM4ZTRhOWNkM2M1MDM3ZWJjM2EzZDNhYmIxIC0tPlxuXG4jIyMgRmFpbHVyZSBiZWhhdmlvclxuXG48IS0tIGlkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbk5lZWRzIHJldmlldy5cbjwhLS0gL2lkOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvciAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvcjpjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIC0tPlxuXG4jIyMgRW52aXJvbm1lbnRcblxuPCEtLSBpZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbk5lZWRzIHJldmlldy4gT2JzZXJ2ZWQgaW1wb3J0czogYHZzY29kZWAuXG48IS0tIC9pZDpmdW5jdGlvbi1lbnZpcm9ubWVudCAtLT5cbjwhLS0gb2RtOmZ1bmN0aW9uLWRldGFpbC1oYXNoOmZ1bmN0aW9uLWVudmlyb25tZW50OmJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjcgLS0-XG5cbiMjIyBCdWdzXG5cblxuLS0tXG48YnI-XG48YnI-XG5cblxuIl1d -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjdjOWRlMzViYzVlYTUzYzkxNjg2YTcyOTk0ZmU0MTJkNGJkOTkwNTA4MjAyZmQ4MjBmZmZhOTY4OGNjYmM1N2QiLCJzZWxlY3RlZCI6IjdjOWRlMzViYzVlYTUzYzkxNjg2YTcyOTk0ZmU0MTJkNGJkOTkwNTA4MjAyZmQ4MjBmZmZhOTY4OGNjYmM1N2QiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI1NGVhYWUzNTkyNDI3ZDBlMzQ3Njc4YmU3MjIxMDMzMjNkZmMyYzhiY2FjNTJhZDhjMjQ5NmFlN2JmMDJhYjQ4Iiwic2VsZWN0ZWQiOiI1NGVhYWUzNTkyNDI3ZDBlMzQ3Njc4YmU3MjIxMDMzMjNkZmMyYzhiY2FjNTJhZDhjMjQ5NmFlN2JmMDJhYjQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMWExYzYzMjZjOGJjMjJkZDE2MGEzMzA3NTlhNGFiMmJkNmVlNGRhZTk4N2QyMDQ0YWI4ZTY2Njc1MDI4MGZkIiwic2VsZWN0ZWQiOiJiMWExYzYzMjZjOGJjMjJkZDE2MGEzMzA3NTlhNGFiMmJkNmVlNGRhZTk4N2QyMDQ0YWI4ZTY2Njc1MDI4MGZkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4Iiwic2VsZWN0ZWQiOiI4MWFiMWVhMTczYzBmYjNmYTg2MWI1YmEyMTdjNzk2YzIyNzMzNDM2MDBiZDRhYWNhMmI4ODI1MzNkYjdhMzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmOTM3MmE1ODU5ZTg0Zjc5OTNhNDEzMTkzNzNjMjE2YmI3Y2RmOGNjYWExZmY2MTQ5OTg1YWZmM2IzMjQxMDM1Iiwic2VsZWN0ZWQiOiJmOTM3MmE1ODU5ZTg0Zjc5OTNhNDEzMTkzNzNjMjE2YmI3Y2RmOGNjYWExZmY2MTQ5OTg1YWZmM2IzMjQxMDM1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4OGM1MzdhNjkxZTMzMTU4ZTc5MmU3YWRlMDAwOWE4YjU4Mzk5Zjk2MDhmMmVjYmY0NDBkODY5NmZiMTZiMDQwIiwic2VsZWN0ZWQiOiI4OGM1MzdhNjkxZTMzMTU4ZTc5MmU3YWRlMDAwOWE4YjU4Mzk5Zjk2MDhmMmVjYmY0NDBkODY5NmZiMTZiMDQwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY3VtZW50YXRpb25cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiN2YyZjYxODI5OTdmOWIzOWIxMWVjNTFiNDZlZGIwMmY4OWYxMjQ4YWMyOWIxOWZkZTBlZjA2ZGZiZDdkNDAzZiIsInNlbGVjdGVkIjoiN2YyZjYxODI5OTdmOWIzOWIxMWVjNTFiNDZlZGIwMmY4OWYxMjQ4YWMyOWIxOWZkZTBlZjA2ZGZiZDdkNDAzZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZDAyMzE2NmQxNGI4MjUyM2VhZDc0ZWE1MmY3NTAyMWQ3Mzc5OGQ1NGNjMTAxYzZmZDE5ZDM3MWQ0ZmNiNGEyNiIsInNlbGVjdGVkIjoiZDAyMzE2NmQxNGI4MjUyM2VhZDc0ZWE1MmY3NTAyMWQ3Mzc5OGQ1NGNjMTAxYzZmZDE5ZDM3MWQ0ZmNiNGEyNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjE5ZGVhYTJhYjUzOWY0NWE0NzkxZDdjMTZlZTQ3OWYyMWM4NjdmZjQzYzlhM2VlOTlmNzExNTAxMTM3OTY3MWIiLCJzZWxlY3RlZCI6IjE5ZGVhYTJhYjUzOWY0NWE0NzkxZDdjMTZlZTQ3OWYyMWM4NjdmZjQzYzlhM2VlOTlmNzExNTAxMTM3OTY3MWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImM0MGM2Mjc4ZmZiNTI2MzVkMmVjZDA5YTkxNTg4NDczMzFkZDlhZjBiYTM0NjczMDFjMjYwZWQxOTVhNDNhYmEiLCJzZWxlY3RlZCI6ImM0MGM2Mjc4ZmZiNTI2MzVkMmVjZDA5YTkxNTg4NDczMzFkZDlhZjBiYTM0NjczMDFjMjYwZWQxOTVhNDNhYmEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImZkMTY2YTBiZWFlMDhhMWI3NzBlYzg1ZTM4ZGZlMGI5MmM4NDgzYzMzYTE1ZmVmMGY1ZjE1MjNmNGY0NTg1ZTYiLCJzZWxlY3RlZCI6ImZkMTY2YTBiZWFlMDhhMWI3NzBlYzg1ZTM4ZGZlMGI5MmM4NDgzYzMzYTE1ZmVmMGY1ZjE1MjNmNGY0NTg1ZTYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlU291cmNlc1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJiZDMzNjg5MDg2YzZjMmQ4ZDA0MmNjZDA2Y2Q4NTg3OTg5MzY1NzBiZmJlYTNhMDgxYTdhZjc2NzMxMGNhMGU4Iiwic2VsZWN0ZWQiOiJiZDMzNjg5MDg2YzZjMmQ4ZDA0MmNjZDA2Y2Q4NTg3OTg5MzY1NzBiZmJlYTNhMDgxYTdhZjc2NzMxMGNhMGU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVTb3VyY2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJkYjM1MTA0MGNiOGY2MWIzNWI4NGM3OWQ5M2NjMTYwN2Q5OTM1MmRlNDcxZWEzNGIzOTMyMjk0Y2E1ZWFiNjRkIiwic2VsZWN0ZWQiOiJkYjM1MTA0MGNiOGY2MWIzNWI4NGM3OWQ5M2NjMTYwN2Q5OTM1MmRlNDcxZWEzNGIzOTMyMjk0Y2E1ZWFiNjRkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiNGFmNGQ4ZmIyZjc3ZDdiNWE5NWZlNzk2MTRiOGQxYzk5MmU1YzIxZjVlNTAyM2YyMGYxNzY5Zjk2N2ExMTNiYyIsInNlbGVjdGVkIjoiNGFmNGQ4ZmIyZjc3ZDdiNWE5NWZlNzk2MTRiOGQxYzk5MmU1YzIxZjVlNTAyM2YyMGYxNzY5Zjk2N2ExMTNiYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIzMTFiYTBmZGQyNDBmZGMxZGRhZjMwMWIzYzljNjZmMDg3YmMyYzY5ZWJjZWMzOWM4MmI5YmE2ZDI5NjFmNTcwIiwic2VsZWN0ZWQiOiIzMTFiYTBmZGQyNDBmZGMxZGRhZjMwMWIzYzljNjZmMDg3YmMyYzY5ZWJjZWMzOWM4MmI5YmE2ZDI5NjFmNTcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY3VtZW50YXRpb25cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY3VtZW50YXRpb25cIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJlOTc0YTk4YjhiMTc5NTg3NGJiNzFlNmI4N2E0NDRhMjQ5NjM4ZTRiZWY3ZTc3NjExMGYxOTBiMzdmNzk3ZDg0Iiwic2VsZWN0ZWQiOiJlOTc0YTk4YjhiMTc5NTg3NGJiNzFlNmI4N2E0NDRhMjQ5NjM4ZTRiZWY3ZTc3NjExMGYxOTBiMzdmNzk3ZDg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxNGYwNGI3ZjU4OWIzYmY0OTM5MjBmYzE3MTM5YzFmYjI5MDg4NWM4ZTRhOWNkM2M1MDM3ZWJjM2EzZDNhYmIxIiwic2VsZWN0ZWQiOiIxNGYwNGI3ZjU4OWIzYmY0OTM5MjBmYzE3MTM5YzFmYjI5MDg4NWM4ZTRhOWNkM2M1MDM3ZWJjM2EzZDNhYmIxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2N1bWVudGF0aW9uXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY3VtZW50YXRpb25cIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jdW1lbnRhdGlvblwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI1MTA0ZTVkZGRjZWQ3MDc5Yzc3YzQ2Y2U2NjE4Y2Y1ZDFkNzc3MTkwNjYwYzI0NGQ4ODRlYWE2OTljYTc1YTgwIiwic2VsZWN0ZWQiOiI1MTA0ZTVkZGRjZWQ3MDc5Yzc3YzQ2Y2U2NjE4Y2Y1ZDFkNzc3MTkwNjYwYzI0NGQ4ODRlYWE2OTljYTc1YTgwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6IjU1NjZkMmIyMmVjMzg2YmQ4MWVmNGZkMDAzMDA0NzUzNTI1N2I2MmUzNmIxNGRlMzdiNGY2ODIzOWY1MTRiOWYiLCJzZWxlY3RlZCI6IjU1NjZkMmIyMmVjMzg2YmQ4MWVmNGZkMDAzMDA0NzUzNTI1N2I2MmUzNmIxNGRlMzdiNGY2ODIzOWY1MTRiOWYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImFlYzJmNWU4NTZkNDMzZTM0MTI0NzYwMWYyMWU2NmVmMzI0ZmM0NTI4OGVjNmM0M2VlYTlmNDc3N2Y1MzRiNTMiLCJzZWxlY3RlZCI6ImFlYzJmNWU4NTZkNDMzZTM0MTI0NzYwMWYyMWU2NmVmMzI0ZmM0NTI4OGVjNmM0M2VlYTlmNDc3N2Y1MzRiNTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjUwN2IxZDk5MDlmNjg3NzFhYzA3YzFjYjM3ZDI0NGZjOGMwNjY1ZTk3YWM0NzE5M2MzNzRkZDRlNmNiNWIzMjAiLCJzZWxlY3RlZCI6IjUwN2IxZDk5MDlmNjg3NzFhYzA3YzFjYjM3ZDI0NGZjOGMwNjY1ZTk3YWM0NzE5M2MzNzRkZDRlNmNiNWIzMjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZVNvdXJjZXNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlU291cmNlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VTb3VyY2VzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIwZTJmMGI4Nzc5ZDI2NzQxNzY3Y2QxOWJlNWJiNGM0NjM5NmRjMzMxZDE3NzIxMDg1MjdhNmFmMjNhNGE5MWQyIiwic2VsZWN0ZWQiOiIwZTJmMGI4Nzc5ZDI2NzQxNzY3Y2QxOWJlNWJiNGM0NjM5NmRjMzMxZDE3NzIxMDg1MjdhNmFmMjNhNGE5MWQyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0MjZkNzNiNjcyMGE5MmFlOGZlOGQyM2QzMmIxMzkyY2VmYTkzYTExODA4OGQ2MGYzNmRiN2JhMDliOTZhMDRmIiwic2VsZWN0ZWQiOiI0MjZkNzNiNjcyMGE5MmFlOGZlOGQyM2QzMmIxMzkyY2VmYTkzYTExODA4OGQ2MGYzNmRiN2JhMDliOTZhMDRmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjQ1MmI1MDg3MTc3YWEwZmJkMjMyYjhmZTAwYjk3NTI2NmY3NGYzNWUxOGM3MWI2NjkwMTFjMDJiODMxMjRlMmQiLCJzZWxlY3RlZCI6IjQ1MmI1MDg3MTc3YWEwZmJkMjMyYjhmZTAwYjk3NTI2NmY3NGYzNWUxOGM3MWI2NjkwMTFjMDJiODMxMjRlMmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6Ijg2NWYyYjNjZmZkYTcxOTRhNjBiZTdkMDkxZDkyZjMxZWI5Y2Q3MjFlZTc0NmE0YTdhZTQ2Y2NmMzk4MjEzNWIiLCJzZWxlY3RlZCI6Ijg2NWYyYjNjZmZkYTcxOTRhNjBiZTdkMDkxZDkyZjMxZWI5Y2Q3MjFlZTc0NmE0YTdhZTQ2Y2NmMzk4MjEzNWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWRjMDI5OTUwMGNiYWRkYWI0ZGM4ZTUyM2E1M2M0NzMwMDJkMGJhNjlmZTU4YzEwOGM1MDM4NTRiYzkwZjFjOSIsInNlbGVjdGVkIjoiOWRjMDI5OTUwMGNiYWRkYWI0ZGM4ZTUyM2E1M2M0NzMwMDJkMGJhNjlmZTU4YzEwOGM1MDM4NTRiYzkwZjFjOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVNYW5pZmVzdHNcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlTWFuaWZlc3RzXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzYzY1ZjY1ZTU4YmI2NDlmZDAyZmY3MjQ5ZmNjZTBiMzVkMzZmYTBkNWVmZTE5MTdkNjBiOGZlZWM2MGU4NTA2Iiwic2VsZWN0ZWQiOiIzYzY1ZjY1ZTU4YmI2NDlmZDAyZmY3MjQ5ZmNjZTBiMzVkMzZmYTBkNWVmZTE5MTdkNjBiOGZlZWM2MGU4NTA2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZU1hbmlmZXN0c1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZjdmZTVhNDE0YjFmMzNhOTJmMWIwMGNkYjcxMTFmYjA2N2UwMjkyZjM0YzQ3Njc3NWUzZjNjODc4OTI3MmNiOCIsInNlbGVjdGVkIjoiZjdmZTVhNDE0YjFmMzNhOTJmMWIwMGNkYjcxMTFmYjA2N2UwMjkyZjM0YzQ3Njc3NWUzZjNjODc4OTI3MmNiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiNTRlYWFlMzU5MjQyN2QwZTM0NzY3OGJlNzIyMTAzMzIzZGZjMmM4YmNhYzUyYWQ4YzI0OTZhZTdiZjAyYWI0OCIsInNlbGVjdGVkIjoiNTRlYWFlMzU5MjQyN2QwZTM0NzY3OGJlNzIyMTAzMzIzZGZjMmM4YmNhYzUyYWQ4YzI0OTZhZTdiZjAyYWI0OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIxYWM2OTVkNTM1M2I0YjYyN2M4OTBkZTIxN2RhM2VhMWQ2Y2JjZjdmNGM2OWEyMWI1YmYzNTY4Y2U2MDhhNGExIiwic2VsZWN0ZWQiOiIxYWM2OTVkNTM1M2I0YjYyN2M4OTBkZTIxN2RhM2VhMWQ2Y2JjZjdmNGM2OWEyMWI1YmYzNTY4Y2U2MDhhNGExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsInNlbGVjdGVkIjoiODFhYjFlYTE3M2MwZmIzZmE4NjFiNWJhMjE3Yzc5NmMyMjczMzQzNjAwYmQ0YWFjYTJiODgyNTMzZGI3YTM2OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImY5MzcyYTU4NTllODRmNzk5M2E0MTMxOTM3M2MyMTZiYjdjZGY4Y2NhYTFmZjYxNDk5ODVhZmYzYjMyNDEwMzUiLCJzZWxlY3RlZCI6ImY5MzcyYTU4NTllODRmNzk5M2E0MTMxOTM3M2MyMTZiYjdjZGY4Y2NhYTFmZjYxNDk5ODVhZmYzYjMyNDEwMzUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiMmFjMWRjNmVlMDU3OGZiODQzYjQyOTUxYjRjMGQ4OTlmOWRjNThmNDFiMGM1ZTc4OTYzYmFmODA3ZTgzM2IwIiwic2VsZWN0ZWQiOiJiMmFjMWRjNmVlMDU3OGZiODQzYjQyOTUxYjRjMGQ4OTlmOWRjNThmNDFiMGM1ZTc4OTYzYmFmODA3ZTgzM2IwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjdmMmY2MTgyOTk3ZjliMzliMTFlYzUxYjQ2ZWRiMDJmODlmMTI0OGFjMjliMTlmZGUwZWYwNmRmYmQ3ZDQwM2YiLCJzZWxlY3RlZCI6IjdmMmY2MTgyOTk3ZjliMzliMTFlYzUxYjQ2ZWRiMDJmODlmMTI0OGFjMjliMTlmZGUwZWYwNmRmYmQ3ZDQwM2YiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMudXBkYXRlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLnVwZGF0ZURvY1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsInNlbGVjdGVkIjoiYmQ1MjE0YzlhNjlmODQ3ZDY2OWNhNjIwNWUxMzE4ZmZkNzM1MzY4YjEzNTViYjI3MDY2N2VmY2ZmMTBjYzBmNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy51cGRhdGVEb2NcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhMmUzMTU2MzA3OGVmODI3NjI4NzM0YmFmNmU4OTRkZTVjNDUyMmNkODNiZTYyYWZjOWQyNzUyNjRhMTA4Y2JhIiwic2VsZWN0ZWQiOiJhMmUzMTU2MzA3OGVmODI3NjI4NzM0YmFmNmU4OTRkZTVjNDUyMmNkODNiZTYyYWZjOWQyNzUyNjRhMTA4Y2JhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMzExYmEwZmRkMjQwZmRjMWRkYWYzMDFiM2M5YzY2ZjA4N2JjMmM2OWViY2VjMzljODJiOWJhNmQyOTYxZjU3MCIsInNlbGVjdGVkIjoiMzExYmEwZmRkMjQwZmRjMWRkYWYzMDFiM2M5YzY2ZjA4N2JjMmM2OWViY2VjMzljODJiOWJhNmQyOTYxZjU3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNTg3MTllYThiZWIxNWYzMDhlZTE3NTMxZDM1MWM2ZTZmNzMwNDcxNjg5YjUyYWFmNzNlNWFjNDUzOTljOGU2MiIsInNlbGVjdGVkIjoiNTg3MTllYThiZWIxNWYzMDhlZTE3NTMxZDM1MWM2ZTZmNzMwNDcxNjg5YjUyYWFmNzNlNWFjNDUzOTljOGU2MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRhc2hib2FyZEZpbGVXYXRjaGVycy5kaXNwb3NlRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjE0ZjA0YjdmNTg5YjNiZjQ5MzkyMGZjMTcxMzljMWZiMjkwODg1YzhlNGE5Y2QzYzUwMzdlYmMzYTNkM2FiYjEiLCJzZWxlY3RlZCI6IjE0ZjA0YjdmNTg5YjNiZjQ5MzkyMGZjMTcxMzljMWZiMjkwODg1YzhlNGE5Y2QzYzUwMzdlYmMzYTNkM2FiYjEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGFzaGJvYXJkRmlsZVdhdGNoZXJzLmRpc3Bvc2VEb2NcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJzZWxlY3RlZCI6ImJkNTIxNGM5YTY5Zjg0N2Q2NjljYTYyMDVlMTMxOGZmZDczNTM2OGIxMzU1YmIyNzA2NjdlZmNmZjEwY2MwZjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJEYXNoYm9hcmRGaWxlV2F0Y2hlcnMuZGlzcG9zZURvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJzZWxlY3RlZCI6IjI3ZGE2MTJhMmYyMzY4MjJjZTM4M2JjMjE3NjE3YmZlM2MwZjJmNmYwMWEyY2Y0YmQyZmJhMjA4MmFhOWE4YjgiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
