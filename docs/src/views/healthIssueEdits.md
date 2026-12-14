---
fileName: "[healthIssueEdits.ts](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/healthIssueEdits.ts)"
componentType: generic
Status: alpha
Platforms: Both
lastReviewed: 2026-12-14
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[dashboardHealthMessages](src/views/dashboardHealthMessages.md)"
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
<!-- id:propsTable.resolvePair -->
<tr>
<!-- id:propsTable.resolvePair.name -->
<td style="vertical-align: middle;"><code>resolvePair</code></td>
<!-- /id:propsTable.resolvePair.name -->
<!-- id:propsTable.resolvePair.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => Promise<DocumentPair | undefined></code></td>
<!-- /id:propsTable.resolvePair.type -->
<!-- id:propsTable.resolvePair.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.resolvePair.req -->
<!-- id:propsTable.resolvePair.default -->
<td style="vertical-align: middle; text-align: center;"><code>getActiveDocPair</code></td>
<!-- /id:propsTable.resolvePair.default -->
<!-- id:propsTable.resolvePair.desciption -->
<td style="vertical-align: middle;">Resolves the active document pair.</td>
<!-- /id:propsTable.resolvePair.desciption -->
</tr>
<!-- /id:propsTable.resolvePair -->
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
const result = await prepareHealthIssueEdit(filePath, expectedContent, start, end, expectedSource, resolvePair);
// result: HealthIssueEditSession
```
<!-- /id:example -->
<!-- odm:example-hash:d540562d9fe0a2115feeccf96afbee3d363dc7a1a967c5590ae7eb20eae35ccf -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `resolvePair`, `captureDoc`, `Number.isInteger`, `verifyPair`, `verifySnapshot`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c9c57dcb085389c6184e1698848a134d289032f748f80fed898bb5b884f72025 -->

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
<!-- id:example -->
### Usage example

```ts
// Run inside an async function.
// Replace argument placeholders with values from your application.
await saveHealthIssueEdit(session, replacement, resolvePair);
```
<!-- /id:example -->
<!-- odm:example-hash:8ce1e9aa94ef146943d831de549a774c0dbf1d43345bc6c194f97deb66853b90 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `verifyPair`, `verifySnapshot`, `matchesDocSnapshot`, `content.slice`, `edit.replace`, `document.positionAt`, `vscode.workspace.applyEdit`, `matchesAppliedDocumentEdit`, `fs.lstat`, `stat.isFile`, `stat.isSymbolicLink`, `fs.readFile`, `document.save`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:7078e1a3c70b42e691c370bc82b20325446c23832aabe205c6455802f8f7c52f -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review. Observed throw messages: `This health issue edit is no longer available.`, `Could not apply the health issue edit.`, `The file changed while applying the edit. Review it in VS Code before saving.`, `The file changed while applying the edit.`, `The health issue changed while applying the edit. Review it in VS Code before saving.`, `Could not save the health issue edit. Save it in VS Code.`.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:db68de10dc43523df79aaa66027c9a2cb3cfb58de06e7328a458f8e7e0b31b03 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `vscode`, `node:fs/promises`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:20c7afa097faa69f6274c171cdd532f1c47192b5b7f28dad379cd20eb8c8a31e -->



---
<br>
<br>

<!-- component-type:generic -->

<!-- odm:generated-baseline:eyJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiODRlNGM3ZjdlMzczMWE3NWMwNjBhODEwNGE3YjBlMmM5NWIzZjNmZmU1MzczZGQxZTU0ZTk0MmQyZDNiZGFlZCIsInNlbGVjdGVkIjoiODRlNGM3ZjdlMzczMWE3NWMwNjBhODEwNGE3YjBlMmM5NWIzZjNmZmU1MzczZGQxZTU0ZTk0MmQyZDNiZGFlZCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiZmNkYmZlMDRkYzJlMmYyZjg2ODZlMmMyYWE3MTcyOWYyMDhiZjQxMzRjYzU1YjRkMGQ3MDI3OWMxZDk1ODZhMyIsInNlbGVjdGVkIjoiZmNkYmZlMDRkYzJlMmYyZjg2ODZlMmMyYWE3MTcyOWYyMDhiZjQxMzRjYzU1YjRkMGQ3MDI3OWMxZDk1ODZhMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMDYwMjVhM2IyODFlNTg0ZDZmY2I2ZmQ5MTY4MzNjM2NmMWNkZDk4NzFmNTM2ZTVjMmI5NzQwZGZkMjkyM2MwIiwic2VsZWN0ZWQiOiIwMDYwMjVhM2IyODFlNTg0ZDZmY2I2ZmQ5MTY4MzNjM2NmMWNkZDk4NzFmNTM2ZTVjMmI5NzQwZGZkMjkyM2MwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiN2Q1NTEzNmFjMDgzYjlhYWZkMzZmYTgyMGM0NGRmYjk1YTBkMTgyNDk4NzhmYjlmZWNlYjNmMGE5MTg0Njc1YyIsInNlbGVjdGVkIjoiN2Q1NTEzNmFjMDgzYjlhYWZkMzZmYTgyMGM0NGRmYjk1YTBkMTgyNDk4NzhmYjlmZWNlYjNmMGE5MTg0Njc1YyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImI5ODkxOWQ1MDhlYWNmZTYxMzk4N2QxMmI4ZWM5ZWVjMWVjMDBkYzQ2NWRjZDBhZTdhMGI2OTAzNjAxZWE5NGQiLCJzZWxlY3RlZCI6ImI5ODkxOWQ1MDhlYWNmZTYxMzk4N2QxMmI4ZWM5ZWVjMWVjMDBkYzQ2NWRjZDBhZTdhMGI2OTAzNjAxZWE5NGQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkNTQwNTYyZDlmZTBhMjExNWZlZWNjZjk2YWZiZWUzZDM2M2RjN2ExYTk2N2M1NTkwYWU3ZWIyMGVhZTM1Y2NmIiwic2VsZWN0ZWQiOiJkNTQwNTYyZDlmZTBhMjExNWZlZWNjZjk2YWZiZWUzZDM2M2RjN2ExYTk2N2M1NTkwYWU3ZWIyMGVhZTM1Y2NmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImM5YzU3ZGNiMDg1Mzg5YzYxODRlMTY5ODg0OGExMzRkMjg5MDMyZjc0OGY4MGZlZDg5OGJiNWI4ODRmNzIwMjUiLCJzZWxlY3RlZCI6ImM5YzU3ZGNiMDg1Mzg5YzYxODRlMTY5ODg0OGExMzRkMjg5MDMyZjc0OGY4MGZlZDg5OGJiNWI4ODRmNzIwMjUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJwcmVwYXJlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIyODk1NjQwZDBiY2Q0ZDU2OGZkNmQ2ZDQxMTlmZmQ1MWU2ZmFkODZmZDljYzRhOGI5ZmEzMDM2ZGI1ZTlhNGY5Iiwic2VsZWN0ZWQiOiIyODk1NjQwZDBiY2Q0ZDU2OGZkNmQ2ZDQxMTlmZmQ1MWU2ZmFkODZmZDljYzRhOGI5ZmEzMDM2ZGI1ZTlhNGY5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wicHJlcGFyZUhlYWx0aElzc3VlRWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiODQyZjljZjlhOTlmMTU3YjNlNDFlNmQ1OTRjY2E3ZThhMjc2ODAwMzQ1NmQ5OTRmNmFmMGUyNzA3MzcwNDg1OCIsInNlbGVjdGVkIjoiODQyZjljZjlhOTlmMTU3YjNlNDFlNmQ1OTRjY2E3ZThhMjc2ODAwMzQ1NmQ5OTRmNmFmMGUyNzA3MzcwNDg1OCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInByZXBhcmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwic2VsZWN0ZWQiOiI2OTM2ZWQxNzhhNTc5NWI5NmE5OWFiYjJkNWFjMDM3Mjk3NjMwNTViMzAzOWE2NDZlOGU1M2JiYjNkOTlmMzIzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6ImExMTkzY2NiNWI3NTQyNTNkN2ViNzA4MjNiNDc2NjQ1Yjg0YWZmY2NkYWU4YzE1MjkzMDQ2ZjE2ZjhjNzVlYWMiLCJzZWxlY3RlZCI6ImExMTkzY2NiNWI3NTQyNTNkN2ViNzA4MjNiNDc2NjQ1Yjg0YWZmY2NkYWU4YzE1MjkzMDQ2ZjE2ZjhjNzVlYWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUxZmY0NzNhOGU1N2RkNWFmYmNkNWEwN2VlZTI3ZWJjNzQ4ODBkOTY5Y2I4MmIxMjlkNDVhYTFjNDkwOThkYTQiLCJzZWxlY3RlZCI6ImUxZmY0NzNhOGU1N2RkNWFmYmNkNWEwN2VlZTI3ZWJjNzQ4ODBkOTY5Y2I4MmIxMjlkNDVhYTFjNDkwOThkYTQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcInByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzUyMzIyNWY4MmM1MDg5NmEwMzJkODQzZjQ0MTBkNTY0YTY2N2I1MDJiMDBiMjYxNTU5NjFlNDI1YWRlYTM0NyIsInNlbGVjdGVkIjoiNzUyMzIyNWY4MmM1MDg5NmEwMzJkODQzZjQ0MTBkNTY0YTY2N2I1MDJiMDBiMjYxNTU5NjFlNDI1YWRlYTM0NyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJzZWxlY3RlZCI6IjUzZDc4OWEwNzI5ZjM0YjgxYmQzNmUwOGY1N2NhMzBmODZiYzQ2MjI3NDMzNWE5MjEyNTNlZmUzYjEyZmZlMjciLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6cmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4Y2UxZTlhYTk0ZWYxNDY5NDNkODMxZGU1NDlhNzc0YzBkYmYxZDQzMzQ1YmM2YzE5NGY5N2RlYjY2ODUzYjkwIiwic2VsZWN0ZWQiOiI4Y2UxZTlhYTk0ZWYxNDY5NDNkODMxZGU1NDlhNzc0YzBkYmYxZDQzMzQ1YmM2YzE5NGY5N2RlYjY2ODUzYjkwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjcwNzhlMWEzYzcwYjQyZTY5MWMzNzBiYzgyYjIwMzI1NDQ2YzIzODMyYWFiZTIwNWM2NDU1ODAyZjhmN2M1MmYiLCJzZWxlY3RlZCI6IjcwNzhlMWEzYzcwYjQyZTY5MWMzNzBiYzgyYjIwMzI1NDQ2YzIzODMyYWFiZTIwNWM2NDU1ODAyZjhmN2M1MmYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJzYXZlSGVhbHRoSXNzdWVFZGl0XCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJkYjY4ZGUxMGRjNDM1MjNkZjc5YWFhNjYwMjdjOWEyY2IzY2ZiNThkZTA2ZTczMjhhNDU4ZjhlN2UwYjMxYjAzIiwic2VsZWN0ZWQiOiJkYjY4ZGUxMGRjNDM1MjNkZjc5YWFhNjYwMjdjOWEyY2IzY2ZiNThkZTA2ZTczMjhhNDU4ZjhlN2UwYjMxYjAzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wic2F2ZUhlYWx0aElzc3VlRWRpdFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjBjN2FmYTA5N2ZhYTY5ZjYyNzRjMTcxY2RkNTMyZjFjNDcxOTJiNWI3ZjI4ZGFkMzc5Y2QyMGViOGM4YTMxZSIsInNlbGVjdGVkIjoiMjBjN2FmYTA5N2ZhYTY5ZjYyNzRjMTcxY2RkNTMyZjFjNDcxOTJiNWI3ZjI4ZGFkMzc5Y2QyMGViOGM4YTMxZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcInNhdmVIZWFsdGhJc3N1ZUVkaXRcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwic2VsZWN0ZWQiOiJjNDhiMjM1YzljYzU2MzBmZTNlNjdlNTAyMDMwY2IxOGMyMmY3NGE0ZTM5ODdkZDAzYzA0ZjIxNThmNzVkMzUwIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
