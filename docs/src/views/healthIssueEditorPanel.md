---
fileName: "[healthIssueEditorPanel.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/healthIssueEditorPanel.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
---
# openHealthIssueEditorPanel
---
<!-- id:functionDescription -->
Opens a webview panel for editing a health issue, providing the necessary context and handling save and close actions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e634ba3757efac189ac185327099144320fa48514eac5e98bab5db8413bdff2c -->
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
<td style="vertical-align: middle;">The URI of the extension, used to resolve local resources.</td>
<!-- /id:propsTable.extensionUri.desciption -->
</tr>
<!-- /id:propsTable.extensionUri -->
<!-- id:propsTable.prepared -->
<tr>
<!-- id:propsTable.prepared.name -->
<td style="vertical-align: middle;"><code>prepared</code></td>
<!-- /id:propsTable.prepared.name -->
<!-- id:propsTable.prepared.type -->
<td style="vertical-align: middle; text-align: center;"><code>PreparedHealthFinding</code></td>
<!-- /id:propsTable.prepared.type -->
<!-- id:propsTable.prepared.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.prepared.req -->
<!-- id:propsTable.prepared.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.prepared.default -->
<!-- id:propsTable.prepared.desciption -->
<td style="vertical-align: middle;">The prepared health finding containing the edit session and related metadata.</td>
<!-- /id:propsTable.prepared.desciption -->
</tr>
<!-- /id:propsTable.prepared -->
<!-- id:propsTable.onSave -->
<tr>
<!-- id:propsTable.onSave.name -->
<td style="vertical-align: middle;"><code>onSave</code></td>
<!-- /id:propsTable.onSave.name -->
<!-- id:propsTable.onSave.type -->
<td style="vertical-align: middle; text-align: center;"><code>(content: string, panel: vscode.WebviewPanel) => Promise<void></code></td>
<!-- /id:propsTable.onSave.type -->
<!-- id:propsTable.onSave.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSave.req -->
<!-- id:propsTable.onSave.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSave.default -->
<!-- id:propsTable.onSave.desciption -->
<td style="vertical-align: middle;">Callback invoked when the user saves the edited content.</td>
<!-- /id:propsTable.onSave.desciption -->
</tr>
<!-- /id:propsTable.onSave -->
<!-- id:propsTable.onClose -->
<tr>
<!-- id:propsTable.onClose.name -->
<td style="vertical-align: middle;"><code>onClose</code></td>
<!-- /id:propsTable.onClose.name -->
<!-- id:propsTable.onClose.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onClose.type -->
<!-- id:propsTable.onClose.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onClose.req -->
<!-- id:propsTable.onClose.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onClose.default -->
<!-- id:propsTable.onClose.desciption -->
<td style="vertical-align: middle;">Callback invoked when the editor panel is closed.</td>
<!-- /id:propsTable.onClose.desciption -->
</tr>
<!-- /id:propsTable.onClose -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.WebviewPanel
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The created webview panel for the health issue editor.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:ddc1400caa48287e15f2df516f55bf4375fd6a1f0752edf605d3cbf0331c33a9 -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// extensionUri: vscode.Uri (required) - The URI of the extension, used to resolve local resources.
// prepared: PreparedHealthFinding (required) - The prepared health finding containing the edit session and related metadata.
// onSave: (content: string, panel: vscode.WebviewPanel) => Promise<void> (required) - Callback invoked when the user saves the edited content.
// onClose: () => void (required) - Callback invoked when the editor panel is closed.
const result = openHealthIssueEditorPanel(extensionUri, prepared, onSave, onClose);
// result: vscode.WebviewPanel
```
<!-- /id:example -->
<!-- odm:example-hash:fb3b32a673e3873df5c9c479f3c94d1eab4fbb88c951c3ece07f2429325fb7b2 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `vscode.Uri.joinPath`, `vscode.window.createWebviewPanel`, `registerEditorDocument`, `panel.onDidDispose`, `panel.webview.onDidReceiveMessage`, `createWebviewHtml`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:453c9e0490f29c40dff57f8f832925388076d7287a368779a0e0b4a7aaabee09 -->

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

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjFiYTYzOWM4ZWIwMWY0ZTdiMmYyZGVjOGM0Y2FhMGQ1YWQzMjRjZDdiNTA1Nzg2Yjg4MzA4MTRmODJlY2NiOWMiLCJzZWxlY3RlZCI6IjFiYTYzOWM4ZWIwMWY0ZTdiMmYyZGVjOGM0Y2FhMGQ1YWQzMjRjZDdiNTA1Nzg2Yjg4MzA4MTRmODJlY2NiOWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlNjM0YmEzNzU3ZWZhYzE4OWFjMTg1MzI3MDk5MTQ0MzIwZmE0ODUxNGVhYzVlOThiYWI1ZGI4NDEzYmRmZjJjIiwic2VsZWN0ZWQiOiJlNjM0YmEzNzU3ZWZhYzE4OWFjMTg1MzI3MDk5MTQ0MzIwZmE0ODUxNGVhYzVlOThiYWI1ZGI4NDEzYmRmZjJjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3ODJlZDJkN2NlNTkyNzViYTBkNGYxNDZjMTllYzJjOTgxZWY0MTBiMWMzZTc2MWZlMGQ4ZTBlNmQ1YmYyMzU1Iiwic2VsZWN0ZWQiOiI3ODJlZDJkN2NlNTkyNzViYTBkNGYxNDZjMTllYzJjOTgxZWY0MTBiMWMzZTc2MWZlMGQ4ZTBlNmQ1YmYyMzU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIxYjVjMjc2OTdmNzY2YTA0Yjc1ZDMyZDhlMzM5OGUyN2IwMmM4ZjJmNDJmMTY1YWZlODRlNTliZDFiZjllN2RlIiwic2VsZWN0ZWQiOiIxYjVjMjc2OTdmNzY2YTA0Yjc1ZDMyZDhlMzM5OGUyN2IwMmM4ZjJmNDJmMTY1YWZlODRlNTliZDFiZjllN2RlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJkZGMxNDAwY2FhNDgyODdlMTVmMmRmNTE2ZjU1YmY0Mzc1ZmQ2YTFmMDc1MmVkZjYwNWQzY2JmMDMzMWMzM2E5Iiwic2VsZWN0ZWQiOiJkZGMxNDAwY2FhNDgyODdlMTVmMmRmNTE2ZjU1YmY0Mzc1ZmQ2YTFmMDc1MmVkZjYwNWQzY2JmMDMzMWMzM2E5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYjNiMzJhNjczZTM4NzNkZjVjOWM0NzlmM2M5NGQxZWFiNGZiYjg4Yzk1MWMzZWNlMDdmMjQyOTMyNWZiN2IyIiwic2VsZWN0ZWQiOiJmYjNiMzJhNjczZTM4NzNkZjVjOWM0NzlmM2M5NGQxZWFiNGZiYjg4Yzk1MWMzZWNlMDdmMjQyOTMyNWZiN2IyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wib3BlbkhlYWx0aElzc3VlRWRpdG9yUGFuZWxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiNDUzYzllMDQ5MGYyOWM0MGRmZjU3ZjhmODMyOTI1Mzg4MDc2ZDcyODdhMzY4Nzc5YTBlMGI0YTdhYWFiZWUwOSIsInNlbGVjdGVkIjoiNDUzYzllMDQ5MGYyOWM0MGRmZjU3ZjhmODMyOTI1Mzg4MDc2ZDcyODdhMzY4Nzc5YTBlMGI0YTdhYWFiZWUwOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5IZWFsdGhJc3N1ZUVkaXRvclBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5IZWFsdGhJc3N1ZUVkaXRvclBhbmVsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5IZWFsdGhJc3N1ZUVkaXRvclBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJvcGVuSGVhbHRoSXNzdWVFZGl0b3JQYW5lbFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNWYxMjY1ZGNjMjY2MjRkZjYxYzM4ZmM0OTkxNTA3NmI3MjU1MjEyYjY5OTNkMTAyMzIwZDllYmEzYWI4ZjhiOSIsInNlbGVjdGVkIjoiNWYxMjY1ZGNjMjY2MjRkZjYxYzM4ZmM0OTkxNTA3NmI3MjU1MjEyYjY5OTNkMTAyMzIwZDllYmEzYWI4ZjhiOSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIm9wZW5IZWFsdGhJc3N1ZUVkaXRvclBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
