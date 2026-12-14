---
fileName: "[documentationPanel.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/documentationPanel.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardDocumentMessages](src/views/dashboardDocumentMessages.md)"
  - "[dashboardHealthMessages](src/views/dashboardHealthMessages.md)"
  - "[dashboardProvider](src/views/dashboardProvider.md)"
  - "[dashboardSettingMessages](src/views/dashboardSettingMessages.md)"
  - "[dashboardSettings](src/views/dashboardSettings.md)"
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
  - "[documentProperties](src/views/documentProperties.md)"
  - "[taskChanges](src/views/taskChanges.md)"
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[BugsPanel](src/views/components/BugsPanel.md)"
  - "[DocHealthPanel](src/views/components/DocHealthPanel.md)"
  - "[SettingsPanel](src/views/components/SettingsPanel.md)"
  - "[TodoPanel](src/views/components/TodoPanel.md)"
  - "[CompletionSummary](src/views/components/display/CompletionSummary.md)"
  - "[PropertyEditor](src/views/components/fields/PropertyEditor.md)"
  - "[PropertyOptionsField](src/views/components/fields/PropertyOptionsField.md)"
  - "[DirectorySettingEditor](src/views/components/forms/DirectorySettingEditor.md)"
  - "[NumberSettingEditor](src/views/components/forms/NumberSettingEditor.md)"
  - "[PropertiesForm](src/views/components/forms/PropertiesForm.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
---
# DocPanelProvider.waitForPendingSaves
---
<!-- id:functionDescription -->
Waits for pending dashboard save queues to flush.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fd4777b28eabe15c1614450c4098292e8380c8d91f3ccf8cd74a8968c28f9caa -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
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
Needs review. Observed calls: `this.saveCoordinator.waitForPendingSaves`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:515497089ed133af74c6b4df234668df57c9aa5c1a82306d3aae196b9b385619 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# DocPanelProvider.resolveWebviewView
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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.resolveWebviewView(view, _context);
```
<!-- /id:example -->
<!-- odm:example-hash:a5c5c27878f7286ce4a099eaddf527611e93da4ac73764d3b196a0ec40329a2b -->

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
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>


# DocPanelProvider.attachWebviewView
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
<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// Replace `instance` with an existing class instance.
instance.attachWebviewView(view, initiallyReady);
```
<!-- /id:example -->
<!-- odm:example-hash:4c927c71b425a5bccad136a9a6559f31971425fc1482b739243a458e365a15d9 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Promise.resolve`, `this.saveCoordinator.createSession`, `getActiveDocIdentity`, `setInterval`, `onDidChangeFileEvents`, `viewSubscriptions.push`, `onDidChangeGitHubBugIssues`, `onDidChangeEditorDoc`, `view.onDidChangeVisibility`, `vscode.window.onDidChangeActiveTextEditor`, `vscode.window.tabGroups.onDidChangeTabs`, `vscode.window.tabGroups.onDidChangeTabGroups`, `vscode.workspace.onDidSaveTextDocument`, `vscode.authentication.onDidChangeSessions`, `vscode.workspace.onDidChangeConfiguration`, `view.webview.onDidReceiveMessage`, `view.onDidDispose`, `publish`, `update`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e0702dd1f32e679eca46d2160471f5c8e1601520e624172fac07f713812067d0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
node
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446 -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJEb2NQYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiJhOWUwMjVjMTlmNDFhYjgzMzdlMjFjYjA2M2ZkNGY3MzgyYTY2NWJjOTI1NjVhNDM3YTE1OTE1MGJiOWY1NmJlIiwic2VsZWN0ZWQiOiJhOWUwMjVjMTlmNDFhYjgzMzdlMjFjYjA2M2ZkNGY3MzgyYTY2NWJjOTI1NjVhNDM3YTE1OTE1MGJiOWY1NmJlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImZkNDc3N2IyOGVhYmUxNWMxNjE0NDUwYzQwOTgyOTJlODM4MGM4ZDkxZjNjY2Y4Y2Q3NGE4OTY4YzI4ZjljYWEiLCJzZWxlY3RlZCI6ImZkNDc3N2IyOGVhYmUxNWMxNjE0NDUwYzQwOTgyOTJlODM4MGM4ZDkxZjNjY2Y4Y2Q3NGE4OTY4YzI4ZjljYWEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsInNlbGVjdGVkIjoiNTNkNzg5YTA3MjlmMzRiODFiZDM2ZTA4ZjU3Y2EzMGY4NmJjNDYyMjc0MzM1YTkyMTI1M2VmZTNiMTJmZmUyNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJjZjkyNWIwNTM3NDA2ZTM5ODI5YzkxOGFkOTM1ZTZlNDQ4NTA1MDliZGQzYTc0MjIwZDc2NjViZTI5Yzk1MDNhIiwic2VsZWN0ZWQiOiJjZjkyNWIwNTM3NDA2ZTM5ODI5YzkxOGFkOTM1ZTZlNDQ4NTA1MDliZGQzYTc0MjIwZDc2NjViZTI5Yzk1MDNhIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiI1MTU0OTcwODllZDEzM2FmNzRjNmI0ZGYyMzQ2NjhkZjU3YzlhYTVjMWE4MjMwNmQzYWFlMTk2YjliMzg1NjE5Iiwic2VsZWN0ZWQiOiI1MTU0OTcwODllZDEzM2FmNzRjNmI0ZGYyMzQ2NjhkZjU3YzlhYTVjMWE4MjMwNmQzYWFlMTk2YjliMzg1NjE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci53YWl0Rm9yUGVuZGluZ1NhdmVzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLndhaXRGb3JQZW5kaW5nU2F2ZXNcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIud2FpdEZvclBlbmRpbmdTYXZlc1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJzZWxlY3RlZCI6IjY5MzZlZDE3OGE1Nzk1Yjk2YTk5YWJiMmQ1YWMwMzcyOTc2MzA1NWIzMDM5YTY0NmU4ZTUzYmJiM2Q5OWYzMjMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjkzODUxMGZmN2JkMWFjM2Q2ZTRhMGZkMDAxMzRkZjcxZDk0ZGFlZjM1ZmM4NTk0Y2I4NDQ0MTA4ZGMzZGQ0NTAiLCJzZWxlY3RlZCI6IjkzODUxMGZmN2JkMWFjM2Q2ZTRhMGZkMDAxMzRkZjcxZDk0ZGFlZjM1ZmM4NTk0Y2I4NDQ0MTA4ZGMzZGQ0NTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJjOThhZTdjNGVlOWM4YWQ1NDNjZWFiYjhkZDU0MzY3MjIzYWYxNTliZWM1NzM3NzBmNWUzNmQ1ZWNmOTk2N2RjIiwic2VsZWN0ZWQiOiJjOThhZTdjNGVlOWM4YWQ1NDNjZWFiYjhkZDU0MzY3MjIzYWYxNTliZWM1NzM3NzBmNWUzNmQ1ZWNmOTk2N2RjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI0YjI3YzU4MDA3NjdmNDZjZDMyZDM3ZThmMWYyNzdlNjIzN2I3ZDUyMWRiYTgxMmIxZmQ3MGU2NDY2YWM0MTk4Iiwic2VsZWN0ZWQiOiI0YjI3YzU4MDA3NjdmNDZjZDMyZDM3ZThmMWYyNzdlNjIzN2I3ZDUyMWRiYTgxMmIxZmQ3MGU2NDY2YWM0MTk4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhNWM1YzI3ODc4ZjcyODZjZTRhMDk5ZWFkZGY1Mjc2MTFlOTNkYTRhYzczNzY0ZDNiMTk2YTBlYzQwMzI5YTJiIiwic2VsZWN0ZWQiOiJhNWM1YzI3ODc4ZjcyODZjZTRhMDk5ZWFkZGY1Mjc2MTFlOTNkYTRhYzczNzY0ZDNiMTk2YTBlYzQwMzI5YTJiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5yZXNvbHZlV2Vidmlld1ZpZXdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYTBiM2JkZjZlZGYzZDQyNjU0MTYzMjE4MWFlZjA5MTgyYjYyZjBkNDI5MWNhZmNiZWEwMThmYTgwNDgxMmM0MSIsInNlbGVjdGVkIjoiYTBiM2JkZjZlZGYzZDQyNjU0MTYzMjE4MWFlZjA5MTgyYjYyZjBkNDI5MWNhZmNiZWEwMThmYTgwNDgxMmM0MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLnJlc29sdmVXZWJ2aWV3Vmlld1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsInNlbGVjdGVkIjoiNTQ1ZWE1Mzg0NjEwMDNlZmRjOGM4MWMyNDQ1MzFiMDAzZjZmMjZjZmNjZjZjMDA3M2IzMjM5ZmRlZGY0OTQ0NiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIucmVzb2x2ZVdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsInNlbGVjdGVkIjoiNjkzNmVkMTc4YTU3OTViOTZhOTlhYmIyZDVhYzAzNzI5NzYzMDU1YjMwMzlhNjQ2ZThlNTNiYmIzZDk5ZjMyMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI5MDBmNzViZjJlYmRjNmNjNjVjYWRlYzU5NWE3YzVlN2IwMGM4M2VmZDhhMjlkMmMxNjZkNTc4N2I4YmFiMWUxIiwic2VsZWN0ZWQiOiI5MDBmNzViZjJlYmRjNmNjNjVjYWRlYzU5NWE3YzVlN2IwMGM4M2VmZDhhMjlkMmMxNjZkNTc4N2I4YmFiMWUxIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJkMzRkMGU1NmRjOThiMzg2Y2I5YzZkN2ZjZDlmY2QyMmJlZGJlMjFkYWRiYzEzNDBmOTI3ZjkyY2EzM2FlN2U4Iiwic2VsZWN0ZWQiOiJkMzRkMGU1NmRjOThiMzg2Y2I5YzZkN2ZjZDlmY2QyMmJlZGJlMjFkYWRiYzEzNDBmOTI3ZjkyY2EzM2FlN2U4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjgzYjYzNzgyOTk0NjA4YTVjYjk5NzBlZDczNjRmNjVjMDM0MDIwM2RiN2EwMTMyOGRlYjM1YWNmNTFhMjMxMTAiLCJzZWxlY3RlZCI6IjgzYjYzNzgyOTk0NjA4YTVjYjk5NzBlZDczNjRmNjVjMDM0MDIwM2RiN2EwMTMyOGRlYjM1YWNmNTFhMjMxMTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwic2VsZWN0ZWQiOiIzNjg0ZDQzZTU0YWU5YjQxMmQxYTFhYTViMzg3ZjFjNTdlZmYyYzAzNjhmODJiMmQ5NjcyOWFmNmQyZjdmMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiNGM5MjdjNzFiNDI1YTViY2NhZDEzNmE5YTY1NTlmMzE5NzE0MjVmYzE0ODJiNzM5MjQzYTQ1OGUzNjVhMTVkOSIsInNlbGVjdGVkIjoiNGM5MjdjNzFiNDI1YTViY2NhZDEzNmE5YTY1NTlmMzE5NzE0MjVmYzE0ODJiNzM5MjQzYTQ1OGUzNjVhMTVkOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJlMDcwMmRkMWYzMmU2NzllY2E0NmQyMTYwNDcxZjVjOGUxNjAxNTIwZTYyNDE3MmZhYzA3ZjcxMzgxMjA2N2QwIiwic2VsZWN0ZWQiOiJlMDcwMmRkMWYzMmU2NzllY2E0NmQyMTYwNDcxZjVjOGUxNjAxNTIwZTYyNDE3MmZhYzA3ZjcxMzgxMjA2N2QwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jUGFuZWxQcm92aWRlci5hdHRhY2hXZWJ2aWV3Vmlld1wiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY1BhbmVsUHJvdmlkZXIuYXR0YWNoV2Vidmlld1ZpZXdcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJzZWxlY3RlZCI6IjU0NWVhNTM4NDYxMDAzZWZkYzhjODFjMjQ0NTMxYjAwM2Y2ZjI2Y2ZjY2Y2YzAwNzNiMzIzOWZkZWRmNDk0NDYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NQYW5lbFByb3ZpZGVyLmF0dGFjaFdlYnZpZXdWaWV3XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsInNlbGVjdGVkIjoiYzQ4YjIzNWM5Y2M1NjMwZmUzZTY3ZTUwMjAzMGNiMThjMjJmNzRhNGUzOTg3ZGQwM2MwNGYyMTU4Zjc1ZDM1MCIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
