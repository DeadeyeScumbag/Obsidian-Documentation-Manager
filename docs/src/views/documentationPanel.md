---
fileName: "[documentationPanel.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentationPanel.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardProvider](src/views/dashboardProvider.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[taskChanges](src/views/taskChanges.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[BugsPanel](src/views/components/BugsPanel.md)"
  - "[DocHealthPanel](src/views/components/DocHealthPanel.md)"
  - "[SettingsPanel](src/views/components/SettingsPanel.md)"
  - "[CompletionSummary](src/views/components/display/CompletionSummary.md)"
  - "[WatcherStatus](src/views/components/display/WatcherStatus.md)"
  - "[PropertyEditor](src/views/components/fields/PropertyEditor.md)"
  - "[PropertyOptionsField](src/views/components/fields/PropertyOptionsField.md)"
  - "[DirectorySettingEditor](src/views/components/forms/DirectorySettingEditor.md)"
  - "[NumberSettingEditor](src/views/components/forms/NumberSettingEditor.md)"
  - "[PropertiesForm](src/views/components/forms/PropertiesForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
---
# DocumentationPanelProvider.waitForPendingSaves
---
<!-- id:functionDescription -->
Waits for pending dashboard save queues to flush.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fd4777b28eabe15c1614450c4098292e8380c8d91f3ccf8cd74a8968c28f9caa -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves after pending saves complete.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:31ab4bcb654b8e26c1dfa7025dfc8a11cf26c953bf8c30d6f8970b12189c6645 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace `instance` with an existing class instance.
await instance.waitForPendingSaves();
```
<!-- /id:example -->
<!-- odm:example-hash:cf925b0537406e39829c918ad935e6e44850509bdd3a74220d7665be29c9503a -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.all`, `[...this.pendingSaveQueues].map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:776fef0c94d4f879094aacc13ac7d29cfcb41870777369007ccc65cb79e5c13f -->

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


# DocumentationPanelProvider.resolveWebviewView
---
<!-- id:functionDescription -->
Initializes and attaches a dashboard webview.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c98ae7c4ee9c8ad543ceabb8dd54367223af159bec573770f5e36d5ecf9967dc -->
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
<td style="vertical-align: middle;">The webview view to resolve.</td>
<!-- /id:propsTable.view.desciption -->
</tr>
<!-- /id:propsTable.view -->
<!-- id:propsTable._context -->
<tr>
<!-- id:propsTable._context.name -->
<td style="vertical-align: middle;"><code>_context</code></td>
<!-- /id:propsTable._context.name -->
<!-- id:propsTable._context.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.WebviewViewResolveContext<unknown></code></td>
<!-- /id:propsTable._context.type -->
<!-- id:propsTable._context.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable._context.req -->
<!-- id:propsTable._context.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable._context.default -->
<!-- id:propsTable._context.desciption -->
<td style="vertical-align: middle;">The VS Code webview resolution context.</td>
<!-- /id:propsTable._context.desciption -->
</tr>
<!-- /id:propsTable._context -->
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
// view: vscode.WebviewView (required) - The webview view to resolve.
// _context: vscode.WebviewViewResolveContext<unknown> (required) - The VS Code webview resolution context.
// Replace `instance` with an existing class instance.
instance.resolveWebviewView(view, _context);
```
<!-- /id:example -->
<!-- odm:example-hash:2840b1161da65d3a93337d0ef1fcb533ffa05db75f79b94f61c77e3d61a8e787 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `initializeDashboardWebview`, `this.attachWebviewView`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a0b3bdf6edf3d426541632181aef09182b62f0d4291cafcbea018fa804812c41 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./dashboardProvider`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:38f3ddb9e74f8a0a19143e1ddeb6a85648b08208c9ea11233d22b9bcee4e5f6e -->



---
<br>
<br>


# DocumentationPanelProvider.attachWebviewView
---
<!-- id:functionDescription -->
Connects dashboard state and event handlers to a webview.
<!-- /id:functionDescription -->
<!-- odm:description-hash:d34d0e56dc98b386cb9c6d7fcd9fcd22bedbe21dadbc1340f927f92ca33ae7e8 -->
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
<td style="vertical-align: middle;">The webview view to attach.</td>
<!-- /id:propsTable.view.desciption -->
</tr>
<!-- /id:propsTable.view -->
<!-- id:propsTable.initiallyReady -->
<tr>
<!-- id:propsTable.initiallyReady.name -->
<td style="vertical-align: middle;"><code>initiallyReady</code></td>
<!-- /id:propsTable.initiallyReady.name -->
<!-- id:propsTable.initiallyReady.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.initiallyReady.type -->
<!-- id:propsTable.initiallyReady.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.initiallyReady.req -->
<!-- id:propsTable.initiallyReady.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.initiallyReady.default -->
<!-- id:propsTable.initiallyReady.desciption -->
<td style="vertical-align: middle;">Whether the webview has already reported readiness.</td>
<!-- /id:propsTable.initiallyReady.desciption -->
</tr>
<!-- /id:propsTable.initiallyReady -->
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
// view: vscode.WebviewView (required) - The webview view to attach.
// initiallyReady: boolean (required) - Whether the webview has already reported readiness.
// Replace `instance` with an existing class instance.
instance.attachWebviewView(view, initiallyReady);
```
<!-- /id:example -->
<!-- odm:example-hash:c5664a5c08914e570eae3a7c71cf97b30df04ea15fdec21dcf9c5825e567b97e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.resolve`, `this.pendingSaveQueues.add`, `getActiveDocumentIdentity`, `setInterval`, `onDidChangeFileEvents`, `onDidChangeDocumentationWatcherStatus`, `viewSubscriptions.push`, `onDidChangeGitHubBugIssues`, `onDidChangeEditorDocument`, `view.onDidChangeVisibility`, `vscode.window.onDidChangeActiveTextEditor`, `vscode.window.tabGroups.onDidChangeTabs`, `vscode.window.tabGroups.onDidChangeTabGroups`, `vscode.workspace.onDidSaveTextDocument`, `vscode.authentication.onDidChangeSessions`, `vscode.workspace.onDidChangeConfiguration`, `view.webview.onDidReceiveMessage`, `view.onDidDispose`, `publish`, `update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a96391280ccbc8858625c5c3bf69ffadd93817362e3cd8eb7602a582cd7b5f3e -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `../errorMessage`, `../editorFeatures`, `../fileSync/markdown/documentationHealth`, `../commands/documentationHealth`, `../config`, `node:fs/promises`, `../fileSync/markdown/obsidianLinkUpdates`, `../fileSync/fileWatchers`, `../fileSync/paths`, `../fileSync/markdown`, `../config/frameworks`, `../fileSync/errorHandling`, `../fileSync/scheduling`, `./dashboardSettings`, `../config/sourceEntries`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:45dc8bfd156d3af9664f46d29d74831ab8886048372a636c9075068c4acb7580 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiYjljMzU0YTM2NWQxOTg4YjViMzRjZjM4M2QwMzk2NjM5Y2MzMzZiZDAwNzgxZDkwZjIxM2ZiNmUwOTFiNmQxYiIsInNlbGVjdGVkIjoiYjljMzU0YTM2NWQxOTg4YjViMzRjZjM4M2QwMzk2NjM5Y2MzMzZiZDAwNzgxZDkwZjIxM2ZiNmUwOTFiNmQxYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmQ0Nzc3YjI4ZWFiZTE1YzE2MTQ0NTBjNDA5ODI5MmU4MzgwYzhkOTFmM2NjZjhjZDc0YTg5NjhjMjhmOWNhYSIsInNlbGVjdGVkIjoiZmQ0Nzc3YjI4ZWFiZTE1YzE2MTQ0NTBjNDA5ODI5MmU4MzgwYzhkOTFmM2NjZjhjZDc0YTg5NjhjMjhmOWNhYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIzMWFiNGJjYjY1NGI4ZTI2YzFkZmE3MDI1ZGZjOGExMWNmMjZjOTUzYmY4YzMwZDZmODk3MGIxMjE4OWM2NjQ1Iiwic2VsZWN0ZWQiOiIzMWFiNGJjYjY1NGI4ZTI2YzFkZmE3MDI1ZGZjOGExMWNmMjZjOTUzYmY4YzMwZDZmODk3MGIxMjE4OWM2NjQ1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiY2Y5MjViMDUzNzQwNmUzOTgyOWM5MThhZDkzNWU2ZTQ0ODUwNTA5YmRkM2E3NDIyMGQ3NjY1YmUyOWM5NTAzYSIsInNlbGVjdGVkIjoiY2Y5MjViMDUzNzQwNmUzOTgyOWM5MThhZDkzNWU2ZTQ0ODUwNTA5YmRkM2E3NDIyMGQ3NjY1YmUyOWM5NTAzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI3NzZmZWYwYzk0ZDRmODc5MDk0YWFjYzEzYWM3ZDI5Y2ZjYjQxODcwNzc3MzY5MDA3Y2NjNjVjYjc5ZTVjMTNmIiwic2VsZWN0ZWQiOiI3NzZmZWYwYzk0ZDRmODc5MDk0YWFjYzEzYWM3ZDI5Y2ZjYjQxODcwNzc3MzY5MDA3Y2NjNjVjYjc5ZTVjMTNmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRhYmE2OGNmOGQ2MTJlNGNkYmQzZWNlMDYxYjIyOTI0YjBhZjNjNzEzOTJlMDc3N2MxYTQyMjI2YjZkOGY4MzIiLCJzZWxlY3RlZCI6ImRhYmE2OGNmOGQ2MTJlNGNkYmQzZWNlMDYxYjIyOTI0YjBhZjNjNzEzOTJlMDc3N2MxYTQyMjI2YjZkOGY4MzIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzk4YWU3YzRlZTljOGFkNTQzY2VhYmI4ZGQ1NDM2NzIyM2FmMTU5YmVjNTczNzcwZjVlMzZkNWVjZjk5NjdkYyIsInNlbGVjdGVkIjoiYzk4YWU3YzRlZTljOGFkNTQzY2VhYmI4ZGQ1NDM2NzIyM2FmMTU5YmVjNTczNzcwZjVlMzZkNWVjZjk5NjdkYyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjRiMjdjNTgwMDc2N2Y0NmNkMzJkMzdlOGYxZjI3N2U2MjM3YjdkNTIxZGJhODEyYjFmZDcwZTY0NjZhYzQxOTgiLCJzZWxlY3RlZCI6IjRiMjdjNTgwMDc2N2Y0NmNkMzJkMzdlOGYxZjI3N2U2MjM3YjdkNTIxZGJhODEyYjFmZDcwZTY0NjZhYzQxOTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsInNlbGVjdGVkIjoiMzY4NGQ0M2U1NGFlOWI0MTJkMWExYWE1YjM4N2YxYzU3ZWZmMmMwMzY4ZjgyYjJkOTY3MjlhZjZkMmY3ZjIxMSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjI4NDBiMTE2MWRhNjVkM2E5MzMzN2QwZWYxZmNiNTMzZmZhMDVkYjc1Zjc5Yjk0ZjYxYzc3ZTNkNjFhOGU3ODciLCJzZWxlY3RlZCI6IjI4NDBiMTE2MWRhNjVkM2E5MzMzN2QwZWYxZmNiNTMzZmZhMDVkYjc1Zjc5Yjk0ZjYxYzc3ZTNkNjFhOGU3ODciLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImEwYjNiZGY2ZWRmM2Q0MjY1NDE2MzIxODFhZWYwOTE4MmI2MmYwZDQyOTFjYWZjYmVhMDE4ZmE4MDQ4MTJjNDEiLCJzZWxlY3RlZCI6ImEwYjNiZGY2ZWRmM2Q0MjY1NDE2MzIxODFhZWYwOTE4MmI2MmYwZDQyOTFjYWZjYmVhMDE4ZmE4MDQ4MTJjNDEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIzOGYzZGRiOWU3NGY4YTBhMTkxNDNlMWRkZWI2YTg1NjQ4YjA4MjA4YzllYTExMjMzZDIyYjliY2VlNGU1ZjZlIiwic2VsZWN0ZWQiOiIzOGYzZGRiOWU3NGY4YTBhMTkxNDNlMWRkZWI2YTg1NjQ4YjA4MjA4YzllYTExMjMzZDIyYjliY2VlNGU1ZjZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsInNlbGVjdGVkIjoiMjdkYTYxMmEyZjIzNjgyMmNlMzgzYmMyMTc2MTdiZmUzYzBmMmY2ZjAxYTJjZjRiZDJmYmEyMDgyYWE5YThiOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMDNkY2FiOTkxYmY4NDU1OTBlMjNhNTU3NWQyNTg5OTU2MjBiMzZhNDk2NjgwZGZkNDE4OGVjMTY5YzNhOGJkYiIsInNlbGVjdGVkIjoiMDNkY2FiOTkxYmY4NDU1OTBlMjNhNTU3NWQyNTg5OTU2MjBiMzZhNDk2NjgwZGZkNDE4OGVjMTY5YzNhOGJkYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImQzNGQwZTU2ZGM5OGIzODZjYjljNmQ3ZmNkOWZjZDIyYmVkYmUyMWRhZGJjMTM0MGY5MjdmOTJjYTMzYWU3ZTgiLCJzZWxlY3RlZCI6ImQzNGQwZTU2ZGM5OGIzODZjYjljNmQ3ZmNkOWZjZDIyYmVkYmUyMWRhZGJjMTM0MGY5MjdmOTJjYTMzYWU3ZTgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgzYjYzNzgyOTk0NjA4YTVjYjk5NzBlZDczNjRmNjVjMDM0MDIwM2RiN2EwMTMyOGRlYjM1YWNmNTFhMjMxMTAiLCJzZWxlY3RlZCI6IjgzYjYzNzgyOTk0NjA4YTVjYjk5NzBlZDczNjRmNjVjMDM0MDIwM2RiN2EwMTMyOGRlYjM1YWNmNTFhMjMxMTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJzZWxlY3RlZCI6IjM2ODRkNDNlNTRhZTliNDEyZDFhMWFhNWIzODdmMWM1N2VmZjJjMDM2OGY4MmIyZDk2NzI5YWY2ZDJmN2YyMTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6ImM1NjY0YTVjMDg5MTRlNTcwZWFlM2E3YzcxY2Y5N2IzMGRmMDRlYTE1ZmRlYzIxZGNmOWM1ODI1ZTU2N2I5N2UiLCJzZWxlY3RlZCI6ImM1NjY0YTVjMDg5MTRlNTcwZWFlM2E3YzcxY2Y5N2IzMGRmMDRlYTE1ZmRlYzIxZGNmOWM1ODI1ZTU2N2I5N2UiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2N1bWVudGF0aW9uUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJhOTYzOTEyODBjY2JjODg1ODYyNWM1YzNiZjY5ZmZhZGQ5MzgxNzM2MmUzY2Q4ZWI3NjAyYTU4MmNkN2I1ZjNlIiwic2VsZWN0ZWQiOiJhOTYzOTEyODBjY2JjODg1ODYyNWM1YzNiZjY5ZmZhZGQ5MzgxNzM2MmUzY2Q4ZWI3NjAyYTU4MmNkN2I1ZjNlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY3VtZW50YXRpb25QYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI0NWRjOGJmZDE1NmQzYWY5NjY0ZjQ2ZDI5ZDc0ODMxYWI4ODg2MDQ4MzcyYTYzNmM5MDc1MDY4YzRhY2I3NTgwIiwic2VsZWN0ZWQiOiI0NWRjOGJmZDE1NmQzYWY5NjY0ZjQ2ZDI5ZDc0ODMxYWI4ODg2MDQ4MzcyYTYzNmM5MDc1MDY4YzRhY2I3NTgwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jdW1lbnRhdGlvblBhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
