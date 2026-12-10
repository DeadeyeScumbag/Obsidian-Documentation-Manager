---
fileName: "[jsDocEdits.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/commands/jsDocEdits.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed: []
---
# getJsDocTextEdits
---
<!-- id:functionDescription -->
Generates the necessary text edits to insert missing JSDoc comments into a source file.
<!-- /id:functionDescription -->
<!-- odm:description-hash:45dc9bc511871632b4a9ba6c77ee1fac88d68b0c25e2b5f9100796b28006ac2f -->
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
<!-- id:propsTable.document -->
<tr>
<!-- id:propsTable.document.name -->
<td style="vertical-align: middle;"><code>document</code></td>
<!-- /id:propsTable.document.name -->
<!-- id:propsTable.document.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The source file document to analyze.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.TextEdit[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An array of text edits required to insert the missing JSDoc comments.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:e365a4cd3f1ed577482fb3edc683c0214631dfb03ac93c89de14ca741ea5270d -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// document: vscode.TextDocument (required) - The source file document to analyze.
const result = getJsDocTextEdits(document);
// result: vscode.TextEdit[]
```
<!-- /id:example -->
<!-- odm:example-hash:9ef9a9ca9357d058f2af36d0c68cb477d334f48c7ae927e8a358475ab6b1adab -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `[
      "typescript",
      "typescriptreact",
      "javascript",
      "javascriptreact",
    ].includes`, `getMissingJsDocInsertions(
    document.getText(),
    document.fileName,
    false,
  ).map`, `getMissingJsDocInsertions`, `document.getText`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fc0246c227b591061a60fa10537d7b72425c476265e832bb0fcfe322f8676d6c -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./jsDocGenerator`, `vscode`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:7541341492c3cb9319a94cfcbbec66673fcfe1ff3364ae31a9016847b83d122b -->


---
<br>
<br>


# completeSourceJsDoc
---
<!-- id:functionDescription -->
Completes the JSDoc comments for a source file by applying the necessary text edits.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b1037647608eee3e8a1fd6f6e8a435b9cac28c498f5d7356f8a60c566594adc9 -->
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
<!-- id:propsTable.document -->
<tr>
<!-- id:propsTable.document.name -->
<td style="vertical-align: middle;"><code>document</code></td>
<!-- /id:propsTable.document.name -->
<!-- id:propsTable.document.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The source file document to analyze and update.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the JSDoc comments have been applied and the document has been saved.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:36f2e7953911bc988a1ce6d7370f93ff1c762d40353865bd8672bf7424c84118 -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// document: vscode.TextDocument (required) - The source file document to analyze and update.
await completeSourceJsDoc(document);
```
<!-- /id:example -->
<!-- odm:example-hash:2ee1b71051b0747204dfa3639f1cdf40f86edb532ba41903ed2949024b0583ff -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `completeDocuments.get`, `getJsDocTextEdits`, `completeDocuments.set`, `document.getText`, `[...edits].sort`, `document.offsetAt`, `expected.slice`, `workspaceEdit.set`, `vscode.workspace.applyEdit`, `document.save`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a8a975410829232364ce08957fb7a3643f44bba47ef65d84dabab824e963d7f5 -->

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


# getAutomaticJsDocTextEdits
---
<!-- id:functionDescription -->
Generates the automatic JSDoc text edits for a source file based on the current watcher configuration.
<!-- /id:functionDescription -->
<!-- odm:description-hash:6e4abb0427b5ef9d512c891222736bfdb47644d257fe8ab8f49074f1533816f4 -->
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
<!-- id:propsTable.document -->
<tr>
<!-- id:propsTable.document.name -->
<td style="vertical-align: middle;"><code>document</code></td>
<!-- /id:propsTable.document.name -->
<!-- id:propsTable.document.type -->
<td style="vertical-align: middle; text-align: center;"><code>vscode.TextDocument</code></td>
<!-- /id:propsTable.document.type -->
<!-- id:propsTable.document.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.document.req -->
<!-- id:propsTable.document.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.document.default -->
<!-- id:propsTable.document.desciption -->
<td style="vertical-align: middle;">The source file document to analyze.</td>
<!-- /id:propsTable.document.desciption -->
</tr>
<!-- /id:propsTable.document -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: vscode.TextEdit[]
<!-- /id:returns -->
<!-- id:function-returnDetails -->
An array of text edits required to insert the missing JSDoc comments automatically.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:f710f7ff97ab84fbe9fe142194ce49722f00a522dd34696fc23a6b68446cb5bd -->

<!-- id:example -->
### Usage example

```ts
// Replace argument placeholders with values from your application.
// document: vscode.TextDocument (required) - The source file document to analyze.
const result = getAutomaticJsDocTextEdits(document);
// result: vscode.TextEdit[]
```
<!-- /id:example -->
<!-- odm:example-hash:0ccef100f52e41bde1ec8e1cfc3da694cdd43e415290a9bff7209765a47da6e3 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getWatcherConfig`, `config.srcRoots.some`, `config.sourceFileExtensions.includes`, `path.extname(document.fileName).toLowerCase`, `path.extname`, `sourceFileFilter`, `getJsDocTextEdits`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:e1c03cdaf7c001bddaa2b401ca8bc9a301ebc65941d0e22cf49026476a1a739a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../config/config`, `../fileSync/paths`, `node:path`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:9d37eed8c2a0a351949b67a82faff2e2d1447874cdc25418c35faa3c02d37a71 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImRmNWM2NzkxMjUzY2I2M2M1MzhlNWI4MWY2ZDE2MmM0YTU0MTMyMDFlZjUwNzkxZTVlNDE1ZTZiYThjZWFhZTEiLCJzZWxlY3RlZCI6ImRmNWM2NzkxMjUzY2I2M2M1MzhlNWI4MWY2ZDE2MmM0YTU0MTMyMDFlZjUwNzkxZTVlNDE1ZTZiYThjZWFhZTEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI0NWRjOWJjNTExODcxNjMyYjRhOWJhNmM3N2VlMWZhYzg4ZDY4YjBjMjVlMmI1ZjkxMDA3OTZiMjgwMDZhYzJmIiwic2VsZWN0ZWQiOiI0NWRjOWJjNTExODcxNjMyYjRhOWJhNmM3N2VlMWZhYzg4ZDY4YjBjMjVlMmI1ZjkxMDA3OTZiMjgwMDZhYzJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MDlkOTJlNDcxMGIyOWEzZDA0YzM3ZDhmOWVhMjBkMjY1MTY3ODk4ZjllZjA2MWIwZGVjZGQ3ZjJiYjkxM2Y2Iiwic2VsZWN0ZWQiOiI2MDlkOTJlNDcxMGIyOWEzZDA0YzM3ZDhmOWVhMjBkMjY1MTY3ODk4ZjllZjA2MWIwZGVjZGQ3ZjJiYjkxM2Y2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZDUwODYwNTlmNGJlZjM0NGE2ODI3MDIzOWE2Zjk3NzhhYTA4Nzk5MzUxMTg3NDJiMDI0MWNlODAwYjExMTE5Iiwic2VsZWN0ZWQiOiI2ZDUwODYwNTlmNGJlZjM0NGE2ODI3MDIzOWE2Zjk3NzhhYTA4Nzk5MzUxMTg3NDJiMDI0MWNlODAwYjExMTE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJlMzY1YTRjZDNmMWVkNTc3NDgyZmIzZWRjNjgzYzAyMTQ2MzFkZmIwM2FjOTNjODlkZTE0Y2E3NDFlYTUyNzBkIiwic2VsZWN0ZWQiOiJlMzY1YTRjZDNmMWVkNTc3NDgyZmIzZWRjNjgzYzAyMTQ2MzFkZmIwM2FjOTNjODlkZTE0Y2E3NDFlYTUyNzBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI5ZWY5YTljYTkzNTdkMDU4ZjJhZjM2ZDBjNjhjYjQ3N2QzMzRmNDhjN2FlOTI3ZThhMzU4NDc1YWI2YjFhZGFiIiwic2VsZWN0ZWQiOiI5ZWY5YTljYTkzNTdkMDU4ZjJhZjM2ZDBjNjhjYjQ3N2QzMzRmNDhjN2FlOTI3ZThhMzU4NDc1YWI2YjFhZGFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0SnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZmMwMjQ2YzIyN2I1OTEwNjFhNjBmYTEwNTM3ZDdiNzI0MjVjNDc2MjY1ZTgzMmJiMGZjZmUzMjJmODY3NmQ2YyIsInNlbGVjdGVkIjoiZmMwMjQ2YzIyN2I1OTEwNjFhNjBmYTEwNTM3ZDdiNzI0MjVjNDc2MjY1ZTgzMmJiMGZjZmUzMjJmODY3NmQ2YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jVGV4dEVkaXRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzU0MTM0MTQ5MmMzY2I5MzE5YTk0Y2ZjYmJlYzY2NjczZmNmZTFmZjMzNjRhZTMxYTkwMTY4NDdiODNkMTIyYiIsInNlbGVjdGVkIjoiNzU0MTM0MTQ5MmMzY2I5MzE5YTk0Y2ZjYmJlYzY2NjczZmNmZTFmZjMzNjRhZTMxYTkwMTY4NDdiODNkMTIyYiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEpzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsInNlbGVjdGVkIjoiY2MzMmQ5ODBiOTc1NmE2NWI3MzFhYjRjYTI0ZTk0YjM4Zjk5N2YzNGM0ODNiODlmZDFhOTFjOGVjYjA3ODMwMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0MGNiMzMyYWU2ZTMwMzI5NWFkZDk5MzE0NDNiNzliYjFkZGI5MWNlN2U1MzE2ZmFjNDc0ODEyYmY4YjdiYTQ4Iiwic2VsZWN0ZWQiOiI0MGNiMzMyYWU2ZTMwMzI5NWFkZDk5MzE0NDNiNzliYjFkZGI5MWNlN2U1MzE2ZmFjNDc0ODEyYmY4YjdiYTQ4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMTAzNzY0NzYwOGVlZTNlOGExZmQ2ZjZlOGE0MzViOWNhYzI4YzQ5OGY1ZDczNTZmOGE2MGM1NjY1OTRhZGM5Iiwic2VsZWN0ZWQiOiJiMTAzNzY0NzYwOGVlZTNlOGExZmQ2ZjZlOGE0MzViOWNhYzI4YzQ5OGY1ZDczNTZmOGE2MGM1NjY1OTRhZGM5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6IjVkNGYyYTk0NWIxNDkwMTZkYzE3YTFlOTQwMGZiNzJhZmUxZDA3ZWNjYjBmNGFiYWFjMmViY2U0ZDg1YjdiYWIiLCJzZWxlY3RlZCI6IjVkNGYyYTk0NWIxNDkwMTZkYzE3YTFlOTQwMGZiNzJhZmUxZDA3ZWNjYjBmNGFiYWFjMmViY2U0ZDg1YjdiYWIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3Iiwic2VsZWN0ZWQiOiI1M2Q3ODlhMDcyOWYzNGI4MWJkMzZlMDhmNTdjYTMwZjg2YmM0NjIyNzQzMzVhOTIxMjUzZWZlM2IxMmZmZTI3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwibGF5b3V0OnJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMzZmMmU3OTUzOTExYmM5ODhhMWNlNmQ3MzcwZjkzZmYxYzc2MmQ0MDM1Mzg2NWJkODY3MmJmNzQyNGM4NDExOCIsInNlbGVjdGVkIjoiMzZmMmU3OTUzOTExYmM5ODhhMWNlNmQ3MzcwZjkzZmYxYzc2MmQ0MDM1Mzg2NWJkODY3MmJmNzQyNGM4NDExOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjJlZTFiNzEwNTFiMDc0NzIwNGRmYTM2MzlmMWNkZjQwZjg2ZWRiNTMyYmE0MTkwM2VkMjk0OTAyNGIwNTgzZmYiLCJzZWxlY3RlZCI6IjJlZTFiNzEwNTFiMDc0NzIwNGRmYTM2MzlmMWNkZjQwZjg2ZWRiNTMyYmE0MTkwM2VkMjk0OTAyNGIwNTgzZmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYThhOTc1NDEwODI5MjMyMzY0Y2UwODk1N2ZiN2EzNjQzZjQ0YmJhNDdlZjY1ZDg0ZGFiYWI4MjRlOTYzZDdmNSIsInNlbGVjdGVkIjoiYThhOTc1NDEwODI5MjMyMzY0Y2UwODk1N2ZiN2EzNjQzZjQ0YmJhNDdlZjY1ZDg0ZGFiYWI4MjRlOTYzZDdmNSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImNvbXBsZXRlU291cmNlSnNEb2NcIixcImxheW91dDpmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJjb21wbGV0ZVNvdXJjZUpzRG9jXCIsXCJmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3Iiwic2VsZWN0ZWQiOiJiZDUyMTRjOWE2OWY4NDdkNjY5Y2E2MjA1ZTEzMThmZmQ3MzUzNjhiMTM1NWJiMjcwNjY3ZWZjZmYxMGNjMGY3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiY29tcGxldGVTb3VyY2VKc0RvY1wiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJzZWxlY3RlZCI6ImNjMzJkOTgwYjk3NTZhNjViNzMxYWI0Y2EyNGU5NGIzOGY5OTdmMzRjNDgzYjg5ZmQxYTkxYzhlY2IwNzgzMDMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImI1NzZjOWQ1YzMwMzFmYTYxMDgzMTEyYjk2MzFhNGNiOTNkNDRlMjVmNGUzNGNmMDJhZDU3ZjViOTM3ZjI3OGUiLCJzZWxlY3RlZCI6ImI1NzZjOWQ1YzMwMzFmYTYxMDgzMTEyYjk2MzFhNGNiOTNkNDRlMjVmNGUzNGNmMDJhZDU3ZjViOTM3ZjI3OGUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI2ZTRhYmIwNDI3YjVlZjlkNTEyYzg5MTIyMjczNmJmZGI0NzY0NGQyNTdmZThhYjhmNDkwNzRmMTUzMzgxNmY0Iiwic2VsZWN0ZWQiOiI2ZTRhYmIwNDI3YjVlZjlkNTEyYzg5MTIyMjczNmJmZGI0NzY0NGQyNTdmZThhYjhmNDkwNzRmMTUzMzgxNmY0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MDlkOTJlNDcxMGIyOWEzZDA0YzM3ZDhmOWVhMjBkMjY1MTY3ODk4ZjllZjA2MWIwZGVjZGQ3ZjJiYjkxM2Y2Iiwic2VsZWN0ZWQiOiI2MDlkOTJlNDcxMGIyOWEzZDA0YzM3ZDhmOWVhMjBkMjY1MTY3ODk4ZjllZjA2MWIwZGVjZGQ3ZjJiYjkxM2Y2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiI2ZDUwODYwNTlmNGJlZjM0NGE2ODI3MDIzOWE2Zjk3NzhhYTA4Nzk5MzUxMTg3NDJiMDI0MWNlODAwYjExMTE5Iiwic2VsZWN0ZWQiOiI2ZDUwODYwNTlmNGJlZjM0NGE2ODI3MDIzOWE2Zjk3NzhhYTA4Nzk5MzUxMTg3NDJiMDI0MWNlODAwYjExMTE5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJmNzEwZjdmZjk3YWI4NGZiZTlmZTE0MjE5NGNlNDk3MjJmMDBhNTIyZGQzNDY5NmZjMjNhNmI2ODQ0NmNiNWJkIiwic2VsZWN0ZWQiOiJmNzEwZjdmZjk3YWI4NGZiZTlmZTE0MjE5NGNlNDk3MjJmMDBhNTIyZGQzNDY5NmZjMjNhNmI2ODQ0NmNiNWJkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwY2NlZjEwMGY1MmU0MWJkZTFlYzhlMWNmYzNkYTY5NGNkZDQzZTQxNTI5MGE5YmZmNzIwOTc2NWE0N2RhNmUzIiwic2VsZWN0ZWQiOiIwY2NlZjEwMGY1MmU0MWJkZTFlYzhlMWNmYzNkYTY5NGNkZDQzZTQxNTI5MGE5YmZmNzIwOTc2NWE0N2RhNmUzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiZ2V0QXV0b21hdGljSnNEb2NUZXh0RWRpdHNcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTFjMDNjZGFmN2MwMDFiZGRhYTJiNDAxY2E4YmM5YTMwMWViYzY1OTQxZDBlMjJjZjQ5MDI2NDc2YTFhNzM5YSIsInNlbGVjdGVkIjoiZTFjMDNjZGFmN2MwMDFiZGRhYTJiNDAxY2E4YmM5YTMwMWViYzY1OTQxZDBlMjJjZjQ5MDI2NDc2YTFhNzM5YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEF1dG9tYXRpY0pzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEF1dG9tYXRpY0pzRG9jVGV4dEVkaXRzXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEF1dG9tYXRpY0pzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJnZXRBdXRvbWF0aWNKc0RvY1RleHRFZGl0c1wiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOWQzN2VlZDhjMmEwYTM1MTk0OWI2N2E4MmZhZmYyZTJkMTQ0Nzg3NGNkYzI1NDE4YzM1ZmFhM2MwMmQzN2E3MSIsInNlbGVjdGVkIjoiOWQzN2VlZDhjMmEwYTM1MTk0OWI2N2E4MmZhZmYyZTJkMTQ0Nzg3NGNkYzI1NDE4YzM1ZmFhM2MwMmQzN2E3MSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcImdldEF1dG9tYXRpY0pzRG9jVGV4dEVkaXRzXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
