---
fileName: "[dashboardProvider.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/dashboardProvider.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[extension](extension.md)"
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# initializeDashboardWebview
---
<!-- id:functionDescription -->
Initializes a dashboard webview with its loading layout and resource URIs.
<!-- /id:functionDescription -->
<!-- odm:description-hash:f4445711aed85bf9b440269dcf6f4e5b78f30dec99283688b998f94200079c68 -->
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
<!-- id:propsTable.view -->
<tr>
<!-- id:propsTable.view.name -->
<td style="vertical-align: middle;"><code>view</code></td>
<!-- /id:propsTable.view.name -->
<!-- id:propsTable.view.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WebviewView</code></td>
<!-- /id:propsTable.view.type -->
<!-- id:propsTable.view.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.view.req -->
<!-- id:propsTable.view.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.view.default -->
<!-- id:propsTable.view.desciption -->
<td style="vertical-align: middle;">The webview view to initialize.</td>
<!-- /id:propsTable.view.desciption -->
</tr>
<!-- /id:propsTable.view -->
<!-- id:propsTable.extensionUri -->
<tr>
<!-- id:propsTable.extensionUri.name -->
<td style="vertical-align: middle;"><code>extensionUri</code></td>
<!-- /id:propsTable.extensionUri.name -->
<!-- id:propsTable.extensionUri.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri</code></td>
<!-- /id:propsTable.extensionUri.type -->
<!-- id:propsTable.extensionUri.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.extensionUri.req -->
<!-- id:propsTable.extensionUri.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.extensionUri.default -->
<!-- id:propsTable.extensionUri.desciption -->
<td style="vertical-align: middle;">The extension installation URI.</td>
<!-- /id:propsTable.extensionUri.desciption -->
</tr>
<!-- /id:propsTable.extensionUri -->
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
// view: vscode.WebviewView (required) - The webview view to initialize.
// extensionUri: vscode.Uri (required) - The extension installation URI.
initializeDashboardWebview(view, extensionUri);
```
<!-- /id:example -->
<!-- odm:example-hash:de96562cd55e9e33ec31d980711079ec4af87b821be931a42c915f9a03bfe8dc -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.Uri.joinPath`, `view.webview.asWebviewUri`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e040675866086405e9b7ce3f403cfb684186ef204000ca39e3eec78a845fe4c8 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `./dashboardLoading`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ca94be51b309fd9ff81b77073d9af3d748b8d16ff57572ba29233e242b3cf222 -->


---
<br>
<br>


# createDeferredDashboardProvider
---
<!-- id:functionDescription -->
Creates a dashboard provider that loads its implementation when a workspace is available.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b34f20207dde99e4b61ea2e351dd489c4cfa17f97d32b850006980bce596351c -->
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
<!-- id:propsTable.extensionUri -->
<tr>
<!-- id:propsTable.extensionUri.name -->
<td style="vertical-align: middle;"><code>extensionUri</code></td>
<!-- /id:propsTable.extensionUri.name -->
<!-- id:propsTable.extensionUri.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.Uri</code></td>
<!-- /id:propsTable.extensionUri.type -->
<!-- id:propsTable.extensionUri.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.extensionUri.req -->
<!-- id:propsTable.extensionUri.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.extensionUri.default -->
<!-- id:propsTable.extensionUri.desciption -->
<td style="vertical-align: middle;">The extension installation URI.</td>
<!-- /id:propsTable.extensionUri.desciption -->
</tr>
<!-- /id:propsTable.extensionUri -->
<!-- id:propsTable.load -->
<tr>
<!-- id:propsTable.load.name -->
<td style="vertical-align: middle;"><code>load</code></td>
<!-- /id:propsTable.load.name -->
<!-- id:propsTable.load.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<DocumentationPanelProvider></code></td>
<!-- /id:propsTable.load.type -->
<!-- id:propsTable.load.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.load.req -->
<!-- id:propsTable.load.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.load.default -->
<!-- id:propsTable.load.desciption -->
<td style="vertical-align: middle;">The function that loads the dashboard provider.</td>
<!-- /id:propsTable.load.desciption -->
</tr>
<!-- /id:propsTable.load -->
<!-- id:propsTable.profile -->
<tr>
<!-- id:propsTable.profile.name -->
<td style="vertical-align: middle;"><code>profile</code></td>
<!-- /id:propsTable.profile.name -->
<!-- id:propsTable.profile.type -->
<td style="vertical-align: middle; text-align: center;"><code>(phase: string) => void</code></td>
<!-- /id:propsTable.profile.type -->
<!-- id:propsTable.profile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.profile.req -->
<!-- id:propsTable.profile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.profile.default -->
<!-- id:propsTable.profile.desciption -->
<td style="vertical-align: middle;">Records dashboard initialization phases.</td>
<!-- /id:propsTable.profile.desciption -->
</tr>
<!-- /id:propsTable.profile -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WebviewViewProvider
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The deferred webview view provider.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:1e15877573e2708b2a2056785b8844e848f14a0d317ff7e1f6cc105f2d7fe258 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// extensionUri: vscode.Uri (required) - The extension installation URI.
// load: () => Promise<DocumentationPanelProvider> (required) - The function that loads the dashboard provider.
// profile: (phase: string) => void (required) - Records dashboard initialization phases.
const result = createDeferredDashboardProvider(extensionUri, load, profile);
// result: vscode.WebviewViewProvider
```
<!-- /id:example -->
<!-- odm:example-hash:1b4945c64b146ff6ece30d95d09c4e48b3c53c83295cca43580f9f8baaa8b989 -->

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
Needs review. Observed imports: `vscode`, `../errorMessage`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:5f1265dcc26624df61c38fc49915076b7255212b6993d102320d9eba3ab8f8b9 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6Ijc0ZjZlYzZhZjQ2MjMwZGU0YzhiOGE3MTFiNGRmZDAzNWNkOWQwZmFiMmM1ZWNhOWZmYzUzOGRiM2ZmMTY4ZjYiLCJzZWxlY3RlZCI6Ijc0ZjZlYzZhZjQ2MjMwZGU0YzhiOGE3MTFiNGRmZDAzNWNkOWQwZmFiMmM1ZWNhOWZmYzUzOGRiM2ZmMTY4ZjYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJmNDQ0NTcxMWFlZDg1YmY5YjQ0MDI2OWRjZjZmNGU1Yjc4ZjMwZGVjOTkyODM2ODhiOTk4Zjk0MjAwMDc5YzY4Iiwic2VsZWN0ZWQiOiJmNDQ0NTcxMWFlZDg1YmY5YjQ0MDI2OWRjZjZmNGU1Yjc4ZjMwZGVjOTkyODM2ODhiOTk4Zjk0MjAwMDc5YzY4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2NzNhNjg1MmVjM2Y5ZGZjZGY3ZTY0M2IwNjdlMGYwZTgyZWQ1ZjA2MTAyOTc5MWE3ZDcyYzJhNTg3NjI3ZDUzIiwic2VsZWN0ZWQiOiI2NzNhNjg1MmVjM2Y5ZGZjZGY3ZTY0M2IwNjdlMGYwZTgyZWQ1ZjA2MTAyOTc5MWE3ZDcyYzJhNTg3NjI3ZDUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZTk2NTYyY2Q1NWU5ZTMzZWMzMWQ5ODA3MTEwNzllYzRhZjg3YjgyMWJlOTMxYTQyYzkxNWY5YTAzYmZlOGRjIiwic2VsZWN0ZWQiOiJkZTk2NTYyY2Q1NWU5ZTMzZWMzMWQ5ODA3MTEwNzllYzRhZjg3YjgyMWJlOTMxYTQyYzkxNWY5YTAzYmZlOGRjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiaW5pdGlhbGl6ZURhc2hib2FyZFdlYnZpZXdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTA0MDY3NTg2NjA4NjQwNWU5YjdjZTNmNDAzY2ZiNjg0MTg2ZWYyMDQwMDBjYTM5ZTNlZWM3OGE4NDVmZTRjOCIsInNlbGVjdGVkIjoiZTA0MDY3NTg2NjA4NjQwNWU5YjdjZTNmNDAzY2ZiNjg0MTg2ZWYyMDQwMDBjYTM5ZTNlZWM3OGE4NDVmZTRjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEYXNoYm9hcmRXZWJ2aWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEYXNoYm9hcmRXZWJ2aWV3XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEYXNoYm9hcmRXZWJ2aWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJpbml0aWFsaXplRGFzaGJvYXJkV2Vidmlld1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2E5NGJlNTFiMzA5ZmQ5ZmY4MWI3NzA3M2Q5YWYzZDc0OGI4ZDE2ZmY1NzU3MmJhMjkyMzNlMjQyYjNjZjIyMiIsInNlbGVjdGVkIjoiY2E5NGJlNTFiMzA5ZmQ5ZmY4MWI3NzA3M2Q5YWYzZDc0OGI4ZDE2ZmY1NzU3MmJhMjkyMzNlMjQyYjNjZjIyMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImluaXRpYWxpemVEYXNoYm9hcmRXZWJ2aWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiIxODkwYjg4YmExMTExNmEzNGMxMTk2OWRlNjJkMGMyNTU5YWQxMjg4OGFmM2RiMDYxN2UxMGJhODNkYzBjMDFiIiwic2VsZWN0ZWQiOiIxODkwYjg4YmExMTExNmEzNGMxMTk2OWRlNjJkMGMyNTU5YWQxMjg4OGFmM2RiMDYxN2UxMGJhODNkYzBjMDFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMzRmMjAyMDdkZGU5OWU0YjYxZWEyZTM1MWRkNDg5YzRjZmExN2Y5N2QzMmI4NTAwMDY5ODBiY2U1OTYzNTFjIiwic2VsZWN0ZWQiOiJiMzRmMjAyMDdkZGU5OWU0YjYxZWEyZTM1MWRkNDg5YzRjZmExN2Y5N2QzMmI4NTAwMDY5ODBiY2U1OTYzNTFjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6ImMzZjdhYjk1ZjRkZTA1MjJjNDJkOGRhNTEzYTFmOWViNDFlYmJmZDg3Y2RmY2VhZGVkMTRkNjczNmMzNzgyNDciLCJzZWxlY3RlZCI6ImMzZjdhYjk1ZjRkZTA1MjJjNDJkOGRhNTEzYTFmOWViNDFlYmJmZDg3Y2RmY2VhZGVkMTRkNjczNmMzNzgyNDciLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiJhMjQ4NDdlNmY2ZTUyZTU5NzVkZjRmNWVlOTJjYjJmMTllOWQzMTcwNmRjZDBmNTFiNTJhMTNlYzhkNmE5NWY2Iiwic2VsZWN0ZWQiOiJhMjQ4NDdlNmY2ZTUyZTU5NzVkZjRmNWVlOTJjYjJmMTllOWQzMTcwNmRjZDBmNTFiNTJhMTNlYzhkNmE5NWY2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMWUxNTg3NzU3M2UyNzA4YjJhMjA1Njc4NWI4ODQ0ZTg0OGYxNGEwZDMxN2ZmN2UxZjZjYzEwNWYyZDdmZTI1OCIsInNlbGVjdGVkIjoiMWUxNTg3NzU3M2UyNzA4YjJhMjA1Njc4NWI4ODQ0ZTg0OGYxNGEwZDMxN2ZmN2UxZjZjYzEwNWYyZDdmZTI1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjFiNDk0NWM2NGIxNDZmZjZlY2UzMGQ5NWQwOWM0ZTQ4YjNjNTNjODMyOTVjY2E0MzU4MGY5ZjhiYWFhOGI5ODkiLCJzZWxlY3RlZCI6IjFiNDk0NWM2NGIxNDZmZjZlY2UzMGQ5NWQwOWM0ZTQ4YjNjNTNjODMyOTVjY2E0MzU4MGY5ZjhiYWFhOGI5ODkiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNyZWF0ZURlZmVycmVkRGFzaGJvYXJkUHJvdmlkZXJcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjcmVhdGVEZWZlcnJlZERhc2hib2FyZFByb3ZpZGVyXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI1ZjEyNjVkY2MyNjYyNGRmNjFjMzhmYzQ5OTE1MDc2YjcyNTUyMTJiNjk5M2QxMDIzMjBkOWViYTNhYjhmOGI5Iiwic2VsZWN0ZWQiOiI1ZjEyNjVkY2MyNjYyNGRmNjFjMzhmYzQ5OTE1MDc2YjcyNTUyMTJiNjk5M2QxMDIzMjBkOWViYTNhYjhmOGI5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY3JlYXRlRGVmZXJyZWREYXNoYm9hcmRQcm92aWRlclwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJzZWxlY3RlZCI6Ijk3ZmEyODJhNDU5NDYwOGZiMGM0OGVjMDc5NzJmMjVlNjRlMDljODFiYWVmZDliZTEwMTI1OWNmMDA0MTdjNmYiLCJjb25maXJtZWQiOnRydWV9fQ -->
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
