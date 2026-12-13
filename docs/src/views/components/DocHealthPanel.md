---
fileName: "[DocHealthPanel.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/DocHealthPanel.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-13
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
---
# DocHealthPanel
---
<!-- id:functionDescription -->
Renders the documentation health panel, displaying project and file health summaries, completion status, and sync actions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:20b50401a386edb94d0f2ef315cd067cc76706ac3c0d16aef5603b74cb2aa357 -->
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
<!-- id:propsTable.state -->
<tr>
<!-- id:propsTable.state.name -->
<td style="vertical-align: middle;"><code>state</code></td>
<!-- /id:propsTable.state.name -->
<!-- id:propsTable.state.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelState</code></td>
<!-- /id:propsTable.state.type -->
<!-- id:propsTable.state.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.state.req -->
<!-- id:propsTable.state.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.state.default -->
<!-- id:propsTable.state.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.state.desciption -->
</tr>
<!-- /id:propsTable.state -->
<!-- id:propsTable.hidden -->
<tr>
<!-- id:propsTable.hidden.name -->
<td style="vertical-align: middle;"><code>hidden</code></td>
<!-- /id:propsTable.hidden.name -->
<!-- id:propsTable.hidden.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.hidden.type -->
<!-- id:propsTable.hidden.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.hidden.req -->
<!-- id:propsTable.hidden.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.hidden.default -->
<!-- id:propsTable.hidden.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.hidden.desciption -->
</tr>
<!-- /id:propsTable.hidden -->
<!-- id:propsTable.readOnly -->
<tr>
<!-- id:propsTable.readOnly.name -->
<td style="vertical-align: middle;"><code>readOnly</code></td>
<!-- /id:propsTable.readOnly.name -->
<!-- id:propsTable.readOnly.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.readOnly.type -->
<!-- id:propsTable.readOnly.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.readOnly.req -->
<!-- id:propsTable.readOnly.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.readOnly.default -->
<!-- id:propsTable.readOnly.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.readOnly.desciption -->
</tr>
<!-- /id:propsTable.readOnly -->
<!-- id:propsTable.actionStatus -->
<tr>
<!-- id:propsTable.actionStatus.name -->
<td style="vertical-align: middle;"><code>actionStatus</code></td>
<!-- /id:propsTable.actionStatus.name -->
<!-- id:propsTable.actionStatus.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.actionStatus.type -->
<!-- id:propsTable.actionStatus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.actionStatus.req -->
<!-- id:propsTable.actionStatus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.actionStatus.default -->
<!-- id:propsTable.actionStatus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.actionStatus.desciption -->
</tr>
<!-- /id:propsTable.actionStatus -->
<!-- id:propsTable.actionError -->
<tr>
<!-- id:propsTable.actionError.name -->
<td style="vertical-align: middle;"><code>actionError</code></td>
<!-- /id:propsTable.actionError.name -->
<!-- id:propsTable.actionError.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.actionError.type -->
<!-- id:propsTable.actionError.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.actionError.req -->
<!-- id:propsTable.actionError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.actionError.default -->
<!-- id:propsTable.actionError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.actionError.desciption -->
</tr>
<!-- /id:propsTable.actionError -->
<!-- id:propsTable.documentActionStatus -->
<tr>
<!-- id:propsTable.documentActionStatus.name -->
<td style="vertical-align: middle;"><code>documentActionStatus</code></td>
<!-- /id:propsTable.documentActionStatus.name -->
<!-- id:propsTable.documentActionStatus.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentActionStatus.type -->
<!-- id:propsTable.documentActionStatus.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.documentActionStatus.req -->
<!-- id:propsTable.documentActionStatus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentActionStatus.default -->
<!-- id:propsTable.documentActionStatus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.documentActionStatus.desciption -->
</tr>
<!-- /id:propsTable.documentActionStatus -->
<!-- id:propsTable.documentActionError -->
<tr>
<!-- id:propsTable.documentActionError.name -->
<td style="vertical-align: middle;"><code>documentActionError</code></td>
<!-- /id:propsTable.documentActionError.name -->
<!-- id:propsTable.documentActionError.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.documentActionError.type -->
<!-- id:propsTable.documentActionError.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.documentActionError.req -->
<!-- id:propsTable.documentActionError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentActionError.default -->
<!-- id:propsTable.documentActionError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.documentActionError.desciption -->
</tr>
<!-- /id:propsTable.documentActionError -->
<!-- id:propsTable.syncBusy -->
<tr>
<!-- id:propsTable.syncBusy.name -->
<td style="vertical-align: middle;"><code>syncBusy</code></td>
<!-- /id:propsTable.syncBusy.name -->
<!-- id:propsTable.syncBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.syncBusy.type -->
<!-- id:propsTable.syncBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.syncBusy.req -->
<!-- id:propsTable.syncBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.syncBusy.default -->
<!-- id:propsTable.syncBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.syncBusy.desciption -->
</tr>
<!-- /id:propsTable.syncBusy -->
<!-- id:propsTable.restoreBusy -->
<tr>
<!-- id:propsTable.restoreBusy.name -->
<td style="vertical-align: middle;"><code>restoreBusy</code></td>
<!-- /id:propsTable.restoreBusy.name -->
<!-- id:propsTable.restoreBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.restoreBusy.type -->
<!-- id:propsTable.restoreBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.restoreBusy.req -->
<!-- id:propsTable.restoreBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.restoreBusy.default -->
<!-- id:propsTable.restoreBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.restoreBusy.desciption -->
</tr>
<!-- /id:propsTable.restoreBusy -->
<!-- id:propsTable.restoreDisabled -->
<tr>
<!-- id:propsTable.restoreDisabled.name -->
<td style="vertical-align: middle;"><code>restoreDisabled</code></td>
<!-- /id:propsTable.restoreDisabled.name -->
<!-- id:propsTable.restoreDisabled.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.restoreDisabled.type -->
<!-- id:propsTable.restoreDisabled.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.restoreDisabled.req -->
<!-- id:propsTable.restoreDisabled.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.restoreDisabled.default -->
<!-- id:propsTable.restoreDisabled.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.restoreDisabled.desciption -->
</tr>
<!-- /id:propsTable.restoreDisabled -->
<!-- id:propsTable.syncAllBusy -->
<tr>
<!-- id:propsTable.syncAllBusy.name -->
<td style="vertical-align: middle;"><code>syncAllBusy</code></td>
<!-- /id:propsTable.syncAllBusy.name -->
<!-- id:propsTable.syncAllBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.syncAllBusy.type -->
<!-- id:propsTable.syncAllBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.syncAllBusy.req -->
<!-- id:propsTable.syncAllBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.syncAllBusy.default -->
<!-- id:propsTable.syncAllBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.syncAllBusy.desciption -->
</tr>
<!-- /id:propsTable.syncAllBusy -->
<!-- id:propsTable.syncAllStatus -->
<tr>
<!-- id:propsTable.syncAllStatus.name -->
<td style="vertical-align: middle;"><code>syncAllStatus</code></td>
<!-- /id:propsTable.syncAllStatus.name -->
<!-- id:propsTable.syncAllStatus.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.syncAllStatus.type -->
<!-- id:propsTable.syncAllStatus.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.syncAllStatus.req -->
<!-- id:propsTable.syncAllStatus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.syncAllStatus.default -->
<!-- id:propsTable.syncAllStatus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.syncAllStatus.desciption -->
</tr>
<!-- /id:propsTable.syncAllStatus -->
<!-- id:propsTable.syncAllError -->
<tr>
<!-- id:propsTable.syncAllError.name -->
<td style="vertical-align: middle;"><code>syncAllError</code></td>
<!-- /id:propsTable.syncAllError.name -->
<!-- id:propsTable.syncAllError.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.syncAllError.type -->
<!-- id:propsTable.syncAllError.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.syncAllError.req -->
<!-- id:propsTable.syncAllError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.syncAllError.default -->
<!-- id:propsTable.syncAllError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.syncAllError.desciption -->
</tr>
<!-- /id:propsTable.syncAllError -->
<!-- id:propsTable.taskError -->
<tr>
<!-- id:propsTable.taskError.name -->
<td style="vertical-align: middle;"><code>taskError</code></td>
<!-- /id:propsTable.taskError.name -->
<!-- id:propsTable.taskError.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.taskError.type -->
<!-- id:propsTable.taskError.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.taskError.req -->
<!-- id:propsTable.taskError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.taskError.default -->
<!-- id:propsTable.taskError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.taskError.desciption -->
</tr>
<!-- /id:propsTable.taskError -->
<!-- id:propsTable.onToggleTask -->
<tr>
<!-- id:propsTable.onToggleTask.name -->
<td style="vertical-align: middle;"><code>onToggleTask</code></td>
<!-- /id:propsTable.onToggleTask.name -->
<!-- id:propsTable.onToggleTask.type -->
<td style="vertical-align: middle; text-align: center;"><code>((task: CompletionTask, checked: boolean) => void) | undefined</code></td>
<!-- /id:propsTable.onToggleTask.type -->
<!-- id:propsTable.onToggleTask.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onToggleTask.req -->
<!-- id:propsTable.onToggleTask.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onToggleTask.default -->
<!-- id:propsTable.onToggleTask.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onToggleTask.desciption -->
</tr>
<!-- /id:propsTable.onToggleTask -->
<!-- id:propsTable.onOpenInObsidian -->
<tr>
<!-- id:propsTable.onOpenInObsidian.name -->
<td style="vertical-align: middle;"><code>onOpenInObsidian</code></td>
<!-- /id:propsTable.onOpenInObsidian.name -->
<!-- id:propsTable.onOpenInObsidian.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onOpenInObsidian.type -->
<!-- id:propsTable.onOpenInObsidian.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onOpenInObsidian.req -->
<!-- id:propsTable.onOpenInObsidian.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenInObsidian.default -->
<!-- id:propsTable.onOpenInObsidian.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenInObsidian.desciption -->
</tr>
<!-- /id:propsTable.onOpenInObsidian -->
<!-- id:propsTable.onSyncDocument -->
<tr>
<!-- id:propsTable.onSyncDocument.name -->
<td style="vertical-align: middle;"><code>onSyncDocument</code></td>
<!-- /id:propsTable.onSyncDocument.name -->
<!-- id:propsTable.onSyncDocument.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onSyncDocument.type -->
<!-- id:propsTable.onSyncDocument.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onSyncDocument.req -->
<!-- id:propsTable.onSyncDocument.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSyncDocument.default -->
<!-- id:propsTable.onSyncDocument.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSyncDocument.desciption -->
</tr>
<!-- /id:propsTable.onSyncDocument -->
<!-- id:propsTable.onRestoreDocument -->
<tr>
<!-- id:propsTable.onRestoreDocument.name -->
<td style="vertical-align: middle;"><code>onRestoreDocument</code></td>
<!-- /id:propsTable.onRestoreDocument.name -->
<!-- id:propsTable.onRestoreDocument.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onRestoreDocument.type -->
<!-- id:propsTable.onRestoreDocument.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onRestoreDocument.req -->
<!-- id:propsTable.onRestoreDocument.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onRestoreDocument.default -->
<!-- id:propsTable.onRestoreDocument.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onRestoreDocument.desciption -->
</tr>
<!-- /id:propsTable.onRestoreDocument -->
<!-- id:propsTable.onSyncAll -->
<tr>
<!-- id:propsTable.onSyncAll.name -->
<td style="vertical-align: middle;"><code>onSyncAll</code></td>
<!-- /id:propsTable.onSyncAll.name -->
<!-- id:propsTable.onSyncAll.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onSyncAll.type -->
<!-- id:propsTable.onSyncAll.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onSyncAll.req -->
<!-- id:propsTable.onSyncAll.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSyncAll.default -->
<!-- id:propsTable.onSyncAll.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSyncAll.desciption -->
</tr>
<!-- /id:propsTable.onSyncAll -->
<!-- id:propsTable.onOpenFinding -->
<tr>
<!-- id:propsTable.onOpenFinding.name -->
<td style="vertical-align: middle;"><code>onOpenFinding</code></td>
<!-- /id:propsTable.onOpenFinding.name -->
<!-- id:propsTable.onOpenFinding.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFinding.type -->
<!-- id:propsTable.onOpenFinding.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFinding.req -->
<!-- id:propsTable.onOpenFinding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFinding.default -->
<!-- id:propsTable.onOpenFinding.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFinding.desciption -->
</tr>
<!-- /id:propsTable.onOpenFinding -->
<!-- id:propsTable.onOpenFile -->
<tr>
<!-- id:propsTable.onOpenFile.name -->
<td style="vertical-align: middle;"><code>onOpenFile</code></td>
<!-- /id:propsTable.onOpenFile.name -->
<!-- id:propsTable.onOpenFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>(index: number) => void</code></td>
<!-- /id:propsTable.onOpenFile.type -->
<!-- id:propsTable.onOpenFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onOpenFile.req -->
<!-- id:propsTable.onOpenFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenFile.default -->
<!-- id:propsTable.onOpenFile.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenFile.desciption -->
</tr>
<!-- /id:propsTable.onOpenFile -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The rendered documentation health panel component.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:93e061edef03b4328676980b3e59641689c8ba072f61ecd72dce1ea0b3903d25 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { state: PanelState; hidden: boolean; readOnly: boolean; actionStatus: string; actionError: boolean; documentActionStatus?: string; documentActionError?: boolean; syncBusy?: boolean; ... 12 more ...; onOpenFile(index: number): void; } (required) - The props object.
<DocHealthPanel state={state} hidden={hidden} readOnly={readOnly} actionStatus={actionStatus} actionError={actionError} documentActionStatus={documentActionStatus} documentActionError={documentActionError} syncBusy={syncBusy} restoreBusy={restoreBusy} restoreDisabled={restoreDisabled} syncAllBusy={syncAllBusy} syncAllStatus={syncAllStatus} syncAllError={syncAllError} taskError={taskError} onToggleTask={onToggleTask} onOpenInObsidian={onOpenInObsidian} onSyncDocument={onSyncDocument} onRestoreDocument={onRestoreDocument} onSyncAll={onSyncAll} onOpenFinding={onOpenFinding} onOpenFile={onOpenFile} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<PanelTabPanel>
  <ExpandableCompletionCard />
  <ExpandableCompletionCard />
  <StatusMessage />
  <StatusMessage />
</PanelTabPanel>
```
<!-- /id:example -->
<!-- odm:example-hash:facf329703e33ddf4b78372c6cab6d4071f276876110d1b06c903358d2882199 -->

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
Needs review. Observed imports: `./layout/PanelTabPanel`, `./display/ExpandableCompletionCard`, `./display/HealthSummary`, `./display/StatusMessage`, `./display/CompletionSummary`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:ab63647e5b9b5e10ed6888ddf0041222e9b757e5fdb530d7af6f5d3992111f9f -->



---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJEb2NIZWFsdGhQYW5lbFwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjJkYTlmMmE2MGQyZDQzZDRlZTJmNGZkYThiZWQ3YzEzOTM4NTNjNzRkZmMzNzgxODU0MGRkYmRhNzhiY2JhMTIiLCJzZWxlY3RlZCI6IjJkYTlmMmE2MGQyZDQzZDRlZTJmNGZkYThiZWQ3YzEzOTM4NTNjNzRkZmMzNzgxODU0MGRkYmRhNzhiY2JhMTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiIyMGI1MDQwMWEzODZlZGI5NGQwZjJlZjMxNWNkMDY3Y2M3NjcwNmFjM2MwZDE2YWVmNTYwM2I3NGNiMmFhMzU3Iiwic2VsZWN0ZWQiOiIyMGI1MDQwMWEzODZlZGI5NGQwZjJlZjMxNWNkMDY3Y2M3NjcwNmFjM2MwZDE2YWVmNTYwM2I3NGNiMmFhMzU3IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI1YmUxYzYyN2NkZDhmY2ZiYzMxNGI0NDM1MzdjMzk1MmJiNjhjM2Q0MzU2ZWJhNjQ1NzViYmJiMzk2NjllMjExIiwic2VsZWN0ZWQiOiI1YmUxYzYyN2NkZDhmY2ZiYzMxNGI0NDM1MzdjMzk1MmJiNjhjM2Q0MzU2ZWJhNjQ1NzViYmJiMzk2NjllMjExIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI5M2UwNjFlZGVmMDNiNDMyODY3Njk4MGIzZTU5NjQxNjg5YzhiYTA3MmY2MWVjZDcyZGNlMWVhMGIzOTAzZDI1Iiwic2VsZWN0ZWQiOiI5M2UwNjFlZGVmMDNiNDMyODY3Njk4MGIzZTU5NjQxNjg5YzhiYTA3MmY2MWVjZDcyZGNlMWVhMGIzOTAzZDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmYWNmMzI5NzAzZTMzZGRmNGI3ODM3MmM2Y2FiNmQ0MDcxZjI3Njg3NjExMGQxYjA2YzkwMzM1OGQyODgyMTk5Iiwic2VsZWN0ZWQiOiJmYWNmMzI5NzAzZTMzZGRmNGI3ODM3MmM2Y2FiNmQ0MDcxZjI3Njg3NjExMGQxYjA2YzkwMzM1OGQyODgyMTk5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRG9jSGVhbHRoUGFuZWxcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0hlYWx0aFBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0hlYWx0aFBhbmVsXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0hlYWx0aFBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEb2NIZWFsdGhQYW5lbFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYWI2MzY0N2U1YjliNWUxMGVkNjg4OGRkZjAwNDEyMjJlOWI3NTdlNWZkYjUzMGQ3YWY2ZjVkMzk5MjExMWY5ZiIsInNlbGVjdGVkIjoiYWI2MzY0N2U1YjliNWUxMGVkNjg4OGRkZjAwNDEyMjJlOWI3NTdlNWZkYjUzMGQ3YWY2ZjVkMzk5MjExMWY5ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRvY0hlYWx0aFBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsInNlbGVjdGVkIjoiNjY3NWYwOWQ0ODBiMDhkZDcyZmY5MmNlZTdlMGQyZmZiMzE4YTM4NzJmNzY5ZjQ1NTlmNTA5NTczMmYyNDBiOSIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMy4gVmVyaWZpY2F0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiMjlhM2ZiODhhNjk0MWRlMmRmMDRhOTViMjk4ZmExNjJjNWE2ZjY1ZTk5Y2FiZGY4M2FlYWU5ZWVhNjgzNDU4MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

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
