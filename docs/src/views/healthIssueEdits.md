---
fileName: "[healthIssueEdits.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/healthIssueEdits.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-10
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanel](src/views/documentationPanel.md)"
  - "[healthFindingEditor](src/views/healthFindingEditor.md)"
---
# prepareHealthIssueEdit
---
<!-- id:functionDescription -->
Captures a trusted, already-resolved issue range and its document versions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:fcdbfe04dc2e2f2f8686e2c2aa71729f208bf4134cc55b4d0d70279c1d9586a3 -->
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
<!-- id:propsTable.filePath -->
<tr>
<!-- id:propsTable.filePath.name -->
<td style="vertical-align: middle;"><code>filePath</code></td>
<!-- /id:propsTable.filePath.name -->
<!-- id:propsTable.filePath.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.filePath.type -->
<!-- id:propsTable.filePath.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.filePath.req -->
<!-- id:propsTable.filePath.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.filePath.default -->
<!-- id:propsTable.filePath.desciption -->
<td style="vertical-align: middle;">The path to the file containing the health issue.</td>
<!-- /id:propsTable.filePath.desciption -->
</tr>
<!-- /id:propsTable.filePath -->
<!-- id:propsTable.expectedContent -->
<tr>
<!-- id:propsTable.expectedContent.name -->
<td style="vertical-align: middle;"><code>expectedContent</code></td>
<!-- /id:propsTable.expectedContent.name -->
<!-- id:propsTable.expectedContent.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.expectedContent.type -->
<!-- id:propsTable.expectedContent.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.expectedContent.req -->
<!-- id:propsTable.expectedContent.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.expectedContent.default -->
<!-- id:propsTable.expectedContent.desciption -->
<td style="vertical-align: middle;">The expected content of the health issue in the file.</td>
<!-- /id:propsTable.expectedContent.desciption -->
</tr>
<!-- /id:propsTable.expectedContent -->
<!-- id:propsTable.start -->
<tr>
<!-- id:propsTable.start.name -->
<td style="vertical-align: middle;"><code>start</code></td>
<!-- /id:propsTable.start.name -->
<!-- id:propsTable.start.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.start.type -->
<!-- id:propsTable.start.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.start.req -->
<!-- id:propsTable.start.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.start.default -->
<!-- id:propsTable.start.desciption -->
<td style="vertical-align: middle;">The starting position of the health issue range.</td>
<!-- /id:propsTable.start.desciption -->
</tr>
<!-- /id:propsTable.start -->
<!-- id:propsTable.end -->
<tr>
<!-- id:propsTable.end.name -->
<td style="vertical-align: middle;"><code>end</code></td>
<!-- /id:propsTable.end.name -->
<!-- id:propsTable.end.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.end.type -->
<!-- id:propsTable.end.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.end.req -->
<!-- id:propsTable.end.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.end.default -->
<!-- id:propsTable.end.desciption -->
<td style="vertical-align: middle;">The ending position of the health issue range.</td>
<!-- /id:propsTable.end.desciption -->
</tr>
<!-- /id:propsTable.end -->
<!-- id:propsTable.expectedSource -->
<tr>
<!-- id:propsTable.expectedSource.name -->
<td style="vertical-align: middle;"><code>expectedSource</code></td>
<!-- /id:propsTable.expectedSource.name -->
<!-- id:propsTable.expectedSource.type -->
<td style="vertical-align: middle; text-align: center;"><code>string | undefined</code></td>
<!-- /id:propsTable.expectedSource.type -->
<!-- id:propsTable.expectedSource.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.expectedSource.req -->
<!-- id:propsTable.expectedSource.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.expectedSource.default -->
<!-- id:propsTable.expectedSource.desciption -->
<td style="vertical-align: middle;">The expected content of the source file, if applicable.</td>
<!-- /id:propsTable.expectedSource.desciption -->
</tr>
<!-- /id:propsTable.expectedSource -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;HealthIssueEditSession&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves to a `HealthIssueEditSession` containing the captured range and document versions.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b98919d508eacfe613987d12b8ec9eec1ec00dc465dcd0ae7a0b6903601ea94d -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// filePath: string (required) - The path to the file containing the health issue.
// expectedContent: string (required) - The expected content of the health issue in the file.
// start: number (required) - The starting position of the health issue range.
// end: number (required) - The ending position of the health issue range.
// expectedSource: string | undefined (optional) - The expected content of the source file, if applicable.
const result = await prepareHealthIssueEdit(filePath, expectedContent, start, end, expectedSource);
// result: HealthIssueEditSession
```
<!-- /id:example -->
<!-- odm:example-hash:df0edfa9f25674457d42c82c33d6dc710f19950db9295d22d79a08d1df2f090d -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `getActiveDocumentPair`, `captureDocument`, `Number.isInteger`, `verifyPair`, `verifySnapshot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:fcf7484bee10fae7a332fb19d2638a9ab278d4b7935869b9dc8b20bda092e171 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `The health issue does not belong to the active document.`, `The health issue changed. Refresh and try again.`, `The source changed. Refresh the health report.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:2895640d0bcd4d568fd6d6d4119ffd51e6fad86fd9cc4a8b9fa3036db5e9a4f9 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./documentActions`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:842f9cf9a99f157b3e41e6d594cca7e8a2768003456d994f6af0e27073704858 -->



---
<br>
<br>


# saveHealthIssueEdit
---
<!-- id:functionDescription -->
Applies and saves one captured range without overwriting concurrent edits.
<!-- /id:functionDescription -->
<!-- odm:description-hash:e1ff473a8e57dd5afbcd5a07eee27ebc74880d969cb82b129d45aa1c49098da4 -->
## Properties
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
<!-- id:propsTable.pair -->
<tr>
<!-- id:propsTable.pair.name -->
<td style="vertical-align: middle;"><code>pair</code></td>
<!-- /id:propsTable.pair.name -->
<!-- id:propsTable.pair.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentPair</code></td>
<!-- /id:propsTable.pair.type -->
<!-- id:propsTable.pair.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.pair.req -->
<!-- id:propsTable.pair.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.pair.default -->
<!-- id:propsTable.pair.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.pair.desciption -->
</tr>
<!-- /id:propsTable.pair -->
<!-- id:propsTable.target -->
<tr>
<!-- id:propsTable.target.name -->
<td style="vertical-align: middle;"><code>target</code></td>
<!-- /id:propsTable.target.name -->
<!-- id:propsTable.target.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentSnapshot</code></td>
<!-- /id:propsTable.target.type -->
<!-- id:propsTable.target.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.target.req -->
<!-- id:propsTable.target.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.target.default -->
<!-- id:propsTable.target.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.target.desciption -->
</tr>
<!-- /id:propsTable.target -->
<!-- id:propsTable.source -->
<tr>
<!-- id:propsTable.source.name -->
<td style="vertical-align: middle;"><code>source</code></td>
<!-- /id:propsTable.source.name -->
<!-- id:propsTable.source.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocumentSnapshot</code></td>
<!-- /id:propsTable.source.type -->
<!-- id:propsTable.source.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.source.req -->
<!-- id:propsTable.source.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.source.default -->
<!-- id:propsTable.source.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.source.desciption -->
</tr>
<!-- /id:propsTable.source -->
<!-- id:propsTable.start -->
<tr>
<!-- id:propsTable.start.name -->
<td style="vertical-align: middle;"><code>start</code></td>
<!-- /id:propsTable.start.name -->
<!-- id:propsTable.start.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.start.type -->
<!-- id:propsTable.start.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.start.req -->
<!-- id:propsTable.start.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.start.default -->
<!-- id:propsTable.start.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.start.desciption -->
</tr>
<!-- /id:propsTable.start -->
<!-- id:propsTable.end -->
<tr>
<!-- id:propsTable.end.name -->
<td style="vertical-align: middle;"><code>end</code></td>
<!-- /id:propsTable.end.name -->
<!-- id:propsTable.end.type -->
<td style="vertical-align: middle; text-align: center;"><code>number</code></td>
<!-- /id:propsTable.end.type -->
<!-- id:propsTable.end.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.end.req -->
<!-- id:propsTable.end.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.end.default -->
<!-- id:propsTable.end.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.end.desciption -->
</tr>
<!-- /id:propsTable.end -->
<!-- id:propsTable.saving -->
<tr>
<!-- id:propsTable.saving.name -->
<td style="vertical-align: middle;"><code>saving</code></td>
<!-- /id:propsTable.saving.name -->
<!-- id:propsTable.saving.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.saving.type -->
<!-- id:propsTable.saving.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.saving.req -->
<!-- id:propsTable.saving.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.saving.default -->
<!-- id:propsTable.saving.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.saving.desciption -->
</tr>
<!-- /id:propsTable.saving -->
<!-- id:propsTable.completed -->
<tr>
<!-- id:propsTable.completed.name -->
<td style="vertical-align: middle;"><code>completed</code></td>
<!-- /id:propsTable.completed.name -->
<!-- id:propsTable.completed.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.completed.type -->
<!-- id:propsTable.completed.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.completed.req -->
<!-- id:propsTable.completed.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.completed.default -->
<!-- id:propsTable.completed.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.completed.desciption -->
</tr>
<!-- /id:propsTable.completed -->
<!-- id:propsTable.replacement -->
<tr>
<!-- id:propsTable.replacement.name -->
<td style="vertical-align: middle;"><code>replacement</code></td>
<!-- /id:propsTable.replacement.name -->
<!-- id:propsTable.replacement.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.replacement.type -->
<!-- id:propsTable.replacement.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.replacement.req -->
<!-- id:propsTable.replacement.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.replacement.default -->
<!-- id:propsTable.replacement.desciption -->
<td style="vertical-align: middle;">The replacement text to apply to the captured range.</td>
<!-- /id:propsTable.replacement.desciption -->
</tr>
<!-- /id:propsTable.replacement -->
<!-- id:propsTable.resolvePair -->
<tr>
<!-- id:propsTable.resolvePair.name -->
<td style="vertical-align: middle;"><code>resolvePair</code></td>
<!-- /id:propsTable.resolvePair.name -->
<!-- id:propsTable.resolvePair.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<DocumentPair | undefined></code></td>
<!-- /id:propsTable.resolvePair.type -->
<!-- id:propsTable.resolvePair.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.resolvePair.req -->
<!-- id:propsTable.resolvePair.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.resolvePair.default -->
<!-- id:propsTable.resolvePair.desciption -->
<td style="vertical-align: middle;">A function to resolve the current active document pair.</td>
<!-- /id:propsTable.resolvePair.desciption -->
</tr>
<!-- /id:propsTable.resolvePair -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: Promise&lt;void&gt;
<!-- /id:returns -->
<!-- id:function-returnDetails -->
A promise that resolves when the edit has been applied and saved.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:8ee029f0aeb50d22a5c4286f0f48daa32f2aba4d2c02b7bebf301fe97a7efa1b -->

<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
// session: HealthIssueEditSession (required) - The health issue edit session containing the captured range and document versions.
// replacement: string (required) - The replacement text to apply to the captured range.
// resolvePair: () => Promise<DocumentPair | undefined> (required) - A function to resolve the current active document pair.
await saveHealthIssueEdit(session, replacement, resolvePair);
```
<!-- /id:example -->
<!-- odm:example-hash:a2a110bf554c6f8b0af2fb6bd877987cc03ce270aa1a52a03b342fb69352b779 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `verifyPair`, `verifySnapshot`, `matchesDocumentSnapshot`, `content.slice`, `edit.replace`, `document.positionAt`, `vscode.workspace.applyEdit`, `matchesAppliedDocumentEdit`, `fs.lstat`, `stat.isFile`, `stat.isSymbolicLink`, `fs.readFile`, `document.save`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:110d26d0fc4f601529ece69306fa48f2066c1e00b39dbbcbf409db267d520ad6 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `This health issue edit is no longer available.`, `The health issue file changed. Refresh and try again.`, `Could not apply the health issue edit.`, `The file changed while applying the edit. Review it in VS Code before saving.`, `The file changed while applying the edit.`, `The health issue changed while applying the edit. Review it in VS Code before saving.`, `Could not save the health issue edit. Save it in VS Code.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:b2b36267823a4eb424375dab4a424c28465c61787eedd951aa4d86a07367ec7e -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:20c7afa097faa69f6274c171cdd532f1c47192b5b7f28dad379cd20eb8c8a31e -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODRlNGM3ZjdlMzczMWE3NWMwNjBhODEwNGE3YjBlMmM5NWIzZjNmZmU1MzczZGQxZTU0ZTk0MmQyZDNiZGFlZCIsInNlbGVjdGVkIjoiODRlNGM3ZjdlMzczMWE3NWMwNjBhODEwNGE3YjBlMmM5NWIzZjNmZmU1MzczZGQxZTU0ZTk0MmQyZDNiZGFlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmNkYmZlMDRkYzJlMmYyZjg2ODZlMmMyYWE3MTcyOWYyMDhiZjQxMzRjYzU1YjRkMGQ3MDI3OWMxZDk1ODZhMyIsInNlbGVjdGVkIjoiZmNkYmZlMDRkYzJlMmYyZjg2ODZlMmMyYWE3MTcyOWYyMDhiZjQxMzRjYzU1YjRkMGQ3MDI3OWMxZDk1ODZhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhMWI5ZDlhZjllNjYzZjdjY2Q3Yzg5NjY3OTA3ZTFkNGM0ZDMzNzZhYjMyMGU0NDI3MjgxYjc2Y2ZkODJmYTJmIiwic2VsZWN0ZWQiOiJhMWI5ZDlhZjllNjYzZjdjY2Q3Yzg5NjY3OTA3ZTFkNGM0ZDMzNzZhYjMyMGU0NDI3MjgxYjc2Y2ZkODJmYTJmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q1NTEzNmFjMDgzYjlhYWZkMzZmYTgyMGM0NGRmYjk1YTBkMTgyNDk4NzhmYjlmZWNlYjNmMGE5MTg0Njc1YyIsInNlbGVjdGVkIjoiN2Q1NTEzNmFjMDgzYjlhYWZkMzZmYTgyMGM0NGRmYjk1YTBkMTgyNDk4NzhmYjlmZWNlYjNmMGE5MTg0Njc1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImI5ODkxOWQ1MDhlYWNmZTYxMzk4N2QxMmI4ZWM5ZWVjMWVjMDBkYzQ2NWRjZDBhZTdhMGI2OTAzNjAxZWE5NGQiLCJzZWxlY3RlZCI6ImI5ODkxOWQ1MDhlYWNmZTYxMzk4N2QxMmI4ZWM5ZWVjMWVjMDBkYzQ2NWRjZDBhZTdhMGI2OTAzNjAxZWE5NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkZjBlZGZhOWYyNTY3NDQ1N2Q0MmM4MmMzM2Q2ZGM3MTBmMTk5NTBkYjkyOTVkMjJkNzlhMDhkMWRmMmYwOTBkIiwic2VsZWN0ZWQiOiJkZjBlZGZhOWYyNTY3NDQ1N2Q0MmM4MmMzM2Q2ZGM3MTBmMTk5NTBkYjkyOTVkMjJkNzlhMDhkMWRmMmYwOTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImZjZjc0ODRiZWUxMGZhZTdhMzMyZmIxOWQyNjM4YTlhYjI3OGQ0Yjc5MzU4NjliOWRjOGIyMGJkYTA5MmUxNzEiLCJzZWxlY3RlZCI6ImZjZjc0ODRiZWUxMGZhZTdhMzMyZmIxOWQyNjM4YTlhYjI3OGQ0Yjc5MzU4NjliOWRjOGIyMGJkYTA5MmUxNzEiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIyODk1NjQwZDBiY2Q0ZDU2OGZkNmQ2ZDQxMTlmZmQ1MWU2ZmFkODZmZDljYzRhOGI5ZmEzMDM2ZGI1ZTlhNGY5Iiwic2VsZWN0ZWQiOiIyODk1NjQwZDBiY2Q0ZDU2OGZkNmQ2ZDQxMTlmZmQ1MWU2ZmFkODZmZDljYzRhOGI5ZmEzMDM2ZGI1ZTlhNGY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODQyZjljZjlhOTlmMTU3YjNlNDFlNmQ1OTRjY2E3ZThhMjc2ODAwMzQ1NmQ5OTRmNmFmMGUyNzA3MzcwNDg1OCIsInNlbGVjdGVkIjoiODQyZjljZjlhOTlmMTU3YjNlNDFlNmQ1OTRjY2E3ZThhMjc2ODAwMzQ1NmQ5OTRmNmFmMGUyNzA3MzcwNDg1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4Iiwic2VsZWN0ZWQiOiIyN2RhNjEyYTJmMjM2ODIyY2UzODNiYzIxNzYxN2JmZTNjMGYyZjZmMDFhMmNmNGJkMmZiYTIwODJhYTlhOGI4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImExMTkzY2NiNWI3NTQyNTNkN2ViNzA4MjNiNDc2NjQ1Yjg0YWZmY2NkYWU4YzE1MjkzMDQ2ZjE2ZjhjNzVlYWMiLCJzZWxlY3RlZCI6ImExMTkzY2NiNWI3NTQyNTNkN2ViNzA4MjNiNDc2NjQ1Yjg0YWZmY2NkYWU4YzE1MjkzMDQ2ZjE2ZjhjNzVlYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUxZmY0NzNhOGU1N2RkNWFmYmNkNWEwN2VlZTI3ZWJjNzQ4ODBkOTY5Y2I4MmIxMjlkNDVhYTFjNDkwOThkYTQiLCJzZWxlY3RlZCI6ImUxZmY0NzNhOGU1N2RkNWFmYmNkNWEwN2VlZTI3ZWJjNzQ4ODBkOTY5Y2I4MmIxMjlkNDVhYTFjNDkwOThkYTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzUyMzIyNWY4MmM1MDg5NmEwMzJkODQzZjQ0MTBkNTY0YTY2N2I1MDJiMDBiMjYxNTU5NjFlNDI1YWRlYTM0NyIsInNlbGVjdGVkIjoiNzUyMzIyNWY4MmM1MDg5NmEwMzJkODQzZjQ0MTBkNTY0YTY2N2I1MDJiMDBiMjYxNTU5NjFlNDI1YWRlYTM0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI4ZWUwMjlmMGFlYjUwZDIyYTVjNDI4NmYwZjQ4ZGFhMzJmMmFiYTRkMmMwMmI3YmViZjMwMWZlOTdhN2VmYTFiIiwic2VsZWN0ZWQiOiI4ZWUwMjlmMGFlYjUwZDIyYTVjNDI4NmYwZjQ4ZGFhMzJmMmFiYTRkMmMwMmI3YmViZjMwMWZlOTdhN2VmYTFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiYTJhMTEwYmY1NTRjNmY4YjBhZjJmYjZiZDg3Nzk4N2NjMDNjZTI3MGFhMWE1MmEwM2IzNDJmYjY5MzUyYjc3OSIsInNlbGVjdGVkIjoiYTJhMTEwYmY1NTRjNmY4YjBhZjJmYjZiZDg3Nzk4N2NjMDNjZTI3MGFhMWE1MmEwM2IzNDJmYjY5MzUyYjc3OSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiIxMTBkMjZkMGZjNGY2MDE1MjllY2U2OTMwNmZhNDhmMjA2NmMxZTAwYjM5ZGJiY2JmNDA5ZGIyNjdkNTIwYWQ2Iiwic2VsZWN0ZWQiOiIxMTBkMjZkMGZjNGY2MDE1MjllY2U2OTMwNmZhNDhmMjA2NmMxZTAwYjM5ZGJiY2JmNDA5ZGIyNjdkNTIwYWQ2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYjJiMzYyNjc4MjNhNGViNDI0Mzc1ZGFiNGE0MjRjMjg0NjVjNjE3ODdlZWRkOTUxYWE0ZDg2YTA3MzY3ZWM3ZSIsInNlbGVjdGVkIjoiYjJiMzYyNjc4MjNhNGViNDI0Mzc1ZGFiNGE0MjRjMjg0NjVjNjE3ODdlZWRkOTUxYWE0ZDg2YTA3MzY3ZWM3ZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjIwYzdhZmEwOTdmYWE2OWY2Mjc0YzE3MWNkZDUzMmYxYzQ3MTkyYjViN2YyOGRhZDM3OWNkMjBlYjhjOGEzMWUiLCJzZWxlY3RlZCI6IjIwYzdhZmEwOTdmYWE2OWY2Mjc0YzE3MWNkZDUzMmYxYzQ3MTkyYjViN2YyOGRhZDM3OWNkMjBlYjhjOGEzMWUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
