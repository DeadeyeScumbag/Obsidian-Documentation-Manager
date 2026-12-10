---
fileName: "[ActivityPanel.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/ActivityPanel.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[documentationPanelApp](src/views/documentationPanelApp.md)"
---
# ActivityPanel
---
<!-- id:functionDescription -->
Renders documentation health, completion, sync actions, and property editors.
<!-- /id:functionDescription -->
<!-- odm:description-hash:bb72e47c21264d1123538b86e5c2fa9389b1e49c09c7b2202182a1db70b1b0cf -->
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
<!-- id:propsTable.draftProperties -->
<tr>
<!-- id:propsTable.draftProperties.name -->
<td style="vertical-align: middle;"><code>draftProperties</code></td>
<!-- /id:propsTable.draftProperties.name -->
<!-- id:propsTable.draftProperties.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyValue></code></td>
<!-- /id:propsTable.draftProperties.type -->
<!-- id:propsTable.draftProperties.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.draftProperties.req -->
<!-- id:propsTable.draftProperties.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.draftProperties.default -->
<!-- id:propsTable.draftProperties.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.draftProperties.desciption -->
</tr>
<!-- /id:propsTable.draftProperties -->
<!-- id:propsTable.propertiesForm -->
<tr>
<!-- id:propsTable.propertiesForm.name -->
<td style="vertical-align: middle;"><code>propertiesForm</code></td>
<!-- /id:propsTable.propertiesForm.name -->
<!-- id:propsTable.propertiesForm.type -->
<td style="vertical-align: middle; text-align: center;"><code>RefObject<HTMLFormElement | null></code></td>
<!-- /id:propsTable.propertiesForm.type -->
<!-- id:propsTable.propertiesForm.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.propertiesForm.req -->
<!-- id:propsTable.propertiesForm.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.propertiesForm.default -->
<!-- id:propsTable.propertiesForm.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.propertiesForm.desciption -->
</tr>
<!-- /id:propsTable.propertiesForm -->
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
<!-- id:propsTable.addPropertyStatus -->
<tr>
<!-- id:propsTable.addPropertyStatus.name -->
<td style="vertical-align: middle;"><code>addPropertyStatus</code></td>
<!-- /id:propsTable.addPropertyStatus.name -->
<!-- id:propsTable.addPropertyStatus.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.addPropertyStatus.type -->
<!-- id:propsTable.addPropertyStatus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.addPropertyStatus.req -->
<!-- id:propsTable.addPropertyStatus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.addPropertyStatus.default -->
<!-- id:propsTable.addPropertyStatus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.addPropertyStatus.desciption -->
</tr>
<!-- /id:propsTable.addPropertyStatus -->
<!-- id:propsTable.addingProperty -->
<tr>
<!-- id:propsTable.addingProperty.name -->
<td style="vertical-align: middle;"><code>addingProperty</code></td>
<!-- /id:propsTable.addingProperty.name -->
<!-- id:propsTable.addingProperty.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.addingProperty.type -->
<!-- id:propsTable.addingProperty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.addingProperty.req -->
<!-- id:propsTable.addingProperty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.addingProperty.default -->
<!-- id:propsTable.addingProperty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.addingProperty.desciption -->
</tr>
<!-- /id:propsTable.addingProperty -->
<!-- id:propsTable.removingProperty -->
<tr>
<!-- id:propsTable.removingProperty.name -->
<td style="vertical-align: middle;"><code>removingProperty</code></td>
<!-- /id:propsTable.removingProperty.name -->
<!-- id:propsTable.removingProperty.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.removingProperty.type -->
<!-- id:propsTable.removingProperty.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.removingProperty.req -->
<!-- id:propsTable.removingProperty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.removingProperty.default -->
<!-- id:propsTable.removingProperty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.removingProperty.desciption -->
</tr>
<!-- /id:propsTable.removingProperty -->
<!-- id:propsTable.removePropertyDisabled -->
<tr>
<!-- id:propsTable.removePropertyDisabled.name -->
<td style="vertical-align: middle;"><code>removePropertyDisabled</code></td>
<!-- /id:propsTable.removePropertyDisabled.name -->
<!-- id:propsTable.removePropertyDisabled.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.removePropertyDisabled.type -->
<!-- id:propsTable.removePropertyDisabled.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.removePropertyDisabled.req -->
<!-- id:propsTable.removePropertyDisabled.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.removePropertyDisabled.default -->
<!-- id:propsTable.removePropertyDisabled.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.removePropertyDisabled.desciption -->
</tr>
<!-- /id:propsTable.removePropertyDisabled -->
<!-- id:propsTable.syncBusy -->
<tr>
<!-- id:propsTable.syncBusy.name -->
<td style="vertical-align: middle;"><code>syncBusy</code></td>
<!-- /id:propsTable.syncBusy.name -->
<!-- id:propsTable.syncBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.syncBusy.type -->
<!-- id:propsTable.syncBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.syncAllError.req -->
<!-- id:propsTable.syncAllError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.syncAllError.default -->
<!-- id:propsTable.syncAllError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.syncAllError.desciption -->
</tr>
<!-- /id:propsTable.syncAllError -->
<!-- id:propsTable.suggestionBusy -->
<tr>
<!-- id:propsTable.suggestionBusy.name -->
<td style="vertical-align: middle;"><code>suggestionBusy</code></td>
<!-- /id:propsTable.suggestionBusy.name -->
<!-- id:propsTable.suggestionBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.suggestionBusy.type -->
<!-- id:propsTable.suggestionBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.suggestionBusy.req -->
<!-- id:propsTable.suggestionBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.suggestionBusy.default -->
<!-- id:propsTable.suggestionBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.suggestionBusy.desciption -->
</tr>
<!-- /id:propsTable.suggestionBusy -->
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
<!-- id:propsTable.onPropertyChange -->
<tr>
<!-- id:propsTable.onPropertyChange.name -->
<td style="vertical-align: middle;"><code>onPropertyChange</code></td>
<!-- /id:propsTable.onPropertyChange.name -->
<!-- id:propsTable.onPropertyChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, value: DocPropertyValue) => void</code></td>
<!-- /id:propsTable.onPropertyChange.type -->
<!-- id:propsTable.onPropertyChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onPropertyChange.req -->
<!-- id:propsTable.onPropertyChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onPropertyChange.default -->
<!-- id:propsTable.onPropertyChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onPropertyChange.desciption -->
</tr>
<!-- /id:propsTable.onPropertyChange -->
<!-- id:propsTable.onAddProperty -->
<tr>
<!-- id:propsTable.onAddProperty.name -->
<td style="vertical-align: middle;"><code>onAddProperty</code></td>
<!-- /id:propsTable.onAddProperty.name -->
<!-- id:propsTable.onAddProperty.type -->
<td style="vertical-align: middle; text-align: center;"><code>(name: string, field: DocPropertyDefinition) => void</code></td>
<!-- /id:propsTable.onAddProperty.type -->
<!-- id:propsTable.onAddProperty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onAddProperty.req -->
<!-- id:propsTable.onAddProperty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onAddProperty.default -->
<!-- id:propsTable.onAddProperty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onAddProperty.desciption -->
</tr>
<!-- /id:propsTable.onAddProperty -->
<!-- id:propsTable.onRemoveProperty -->
<tr>
<!-- id:propsTable.onRemoveProperty.name -->
<td style="vertical-align: middle;"><code>onRemoveProperty</code></td>
<!-- /id:propsTable.onRemoveProperty.name -->
<!-- id:propsTable.onRemoveProperty.type -->
<td style="vertical-align: middle; text-align: center;"><code>((name: string) => void) | undefined</code></td>
<!-- /id:propsTable.onRemoveProperty.type -->
<!-- id:propsTable.onRemoveProperty.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onRemoveProperty.req -->
<!-- id:propsTable.onRemoveProperty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onRemoveProperty.default -->
<!-- id:propsTable.onRemoveProperty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onRemoveProperty.desciption -->
</tr>
<!-- /id:propsTable.onRemoveProperty -->
<!-- id:propsTable.onPropertyTextFocus -->
<tr>
<!-- id:propsTable.onPropertyTextFocus.name -->
<td style="vertical-align: middle;"><code>onPropertyTextFocus</code></td>
<!-- /id:propsTable.onPropertyTextFocus.name -->
<!-- id:propsTable.onPropertyTextFocus.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onPropertyTextFocus.type -->
<!-- id:propsTable.onPropertyTextFocus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onPropertyTextFocus.req -->
<!-- id:propsTable.onPropertyTextFocus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onPropertyTextFocus.default -->
<!-- id:propsTable.onPropertyTextFocus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onPropertyTextFocus.desciption -->
</tr>
<!-- /id:propsTable.onPropertyTextFocus -->
<!-- id:propsTable.onPropertyTextBlur -->
<tr>
<!-- id:propsTable.onPropertyTextBlur.name -->
<td style="vertical-align: middle;"><code>onPropertyTextBlur</code></td>
<!-- /id:propsTable.onPropertyTextBlur.name -->
<!-- id:propsTable.onPropertyTextBlur.type -->
<td style="vertical-align: middle; text-align: center;"><code>(nextTextInput: boolean) => void</code></td>
<!-- /id:propsTable.onPropertyTextBlur.type -->
<!-- id:propsTable.onPropertyTextBlur.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onPropertyTextBlur.req -->
<!-- id:propsTable.onPropertyTextBlur.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onPropertyTextBlur.default -->
<!-- id:propsTable.onPropertyTextBlur.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onPropertyTextBlur.desciption -->
</tr>
<!-- /id:propsTable.onPropertyTextBlur -->
<!-- id:propsTable.onOpenInObsidian -->
<tr>
<!-- id:propsTable.onOpenInObsidian.name -->
<td style="vertical-align: middle;"><code>onOpenInObsidian</code></td>
<!-- /id:propsTable.onOpenInObsidian.name -->
<!-- id:propsTable.onOpenInObsidian.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onOpenInObsidian.type -->
<!-- id:propsTable.onOpenInObsidian.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onSyncDocument.type -->
<!-- id:propsTable.onSyncDocument.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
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
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onSyncAll.type -->
<!-- id:propsTable.onSyncAll.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSyncAll.req -->
<!-- id:propsTable.onSyncAll.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSyncAll.default -->
<!-- id:propsTable.onSyncAll.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSyncAll.desciption -->
</tr>
<!-- /id:propsTable.onSyncAll -->
<!-- id:propsTable.onOpenHealthFinding -->
<tr>
<!-- id:propsTable.onOpenHealthFinding.name -->
<td style="vertical-align: middle;"><code>onOpenHealthFinding</code></td>
<!-- /id:propsTable.onOpenHealthFinding.name -->
<!-- id:propsTable.onOpenHealthFinding.type -->
<td style="vertical-align: middle; text-align: center;"><code>((index: number) => void) | undefined</code></td>
<!-- /id:propsTable.onOpenHealthFinding.type -->
<!-- id:propsTable.onOpenHealthFinding.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onOpenHealthFinding.req -->
<!-- id:propsTable.onOpenHealthFinding.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenHealthFinding.default -->
<!-- id:propsTable.onOpenHealthFinding.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenHealthFinding.desciption -->
</tr>
<!-- /id:propsTable.onOpenHealthFinding -->
<!-- id:propsTable.onOpenProjectHealthFile -->
<tr>
<!-- id:propsTable.onOpenProjectHealthFile.name -->
<td style="vertical-align: middle;"><code>onOpenProjectHealthFile</code></td>
<!-- /id:propsTable.onOpenProjectHealthFile.name -->
<!-- id:propsTable.onOpenProjectHealthFile.type -->
<td style="vertical-align: middle; text-align: center;"><code>((index: number) => void) | undefined</code></td>
<!-- /id:propsTable.onOpenProjectHealthFile.type -->
<!-- id:propsTable.onOpenProjectHealthFile.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onOpenProjectHealthFile.req -->
<!-- id:propsTable.onOpenProjectHealthFile.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onOpenProjectHealthFile.default -->
<!-- id:propsTable.onOpenProjectHealthFile.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onOpenProjectHealthFile.desciption -->
</tr>
<!-- /id:propsTable.onOpenProjectHealthFile -->
<!-- id:propsTable.onComponentSuggestion -->
<tr>
<!-- id:propsTable.onComponentSuggestion.name -->
<td style="vertical-align: middle;"><code>onComponentSuggestion</code></td>
<!-- /id:propsTable.onComponentSuggestion.name -->
<!-- id:propsTable.onComponentSuggestion.type -->
<td style="vertical-align: middle; text-align: center;"><code>((accept: boolean) => void) | undefined</code></td>
<!-- /id:propsTable.onComponentSuggestion.type -->
<!-- id:propsTable.onComponentSuggestion.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onComponentSuggestion.req -->
<!-- id:propsTable.onComponentSuggestion.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onComponentSuggestion.default -->
<!-- id:propsTable.onComponentSuggestion.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onComponentSuggestion.desciption -->
</tr>
<!-- /id:propsTable.onComponentSuggestion -->
<!-- id:propsTable.onSubmit -->
<tr>
<!-- id:propsTable.onSubmit.name -->
<td style="vertical-align: middle;"><code>onSubmit</code></td>
<!-- /id:propsTable.onSubmit.name -->
<!-- id:propsTable.onSubmit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(event: FormEvent<HTMLFormElement>) => void</code></td>
<!-- /id:propsTable.onSubmit.type -->
<!-- id:propsTable.onSubmit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSubmit.req -->
<!-- id:propsTable.onSubmit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSubmit.default -->
<!-- id:propsTable.onSubmit.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSubmit.desciption -->
</tr>
<!-- /id:propsTable.onSubmit -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The activity tab panel.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:fe29f0b934e1d480ae75b101efc753de8b98eed8f44cbed59a84ef249ae405ac -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: ActivityPanelProps (required) - The activity panel properties.
<ActivityPanel state={state} hidden={hidden} draftProperties={draftProperties} propertiesForm={propertiesForm} actionStatus={actionStatus} actionError={actionError} addPropertyStatus={addPropertyStatus} addingProperty={addingProperty} removingProperty={removingProperty} removePropertyDisabled={removePropertyDisabled} syncBusy={syncBusy} restoreBusy={restoreBusy} restoreDisabled={restoreDisabled} syncAllBusy={syncAllBusy} syncAllStatus={syncAllStatus} syncAllError={syncAllError} suggestionBusy={suggestionBusy} taskError={taskError} onToggleTask={onToggleTask} onPropertyChange={onPropertyChange} onAddProperty={onAddProperty} onRemoveProperty={onRemoveProperty} onPropertyTextFocus={onPropertyTextFocus} onPropertyTextBlur={onPropertyTextBlur} onOpenInObsidian={onOpenInObsidian} onSyncDocument={onSyncDocument} onRestoreDocument={onRestoreDocument} onSyncAll={onSyncAll} onOpenHealthFinding={onOpenHealthFinding} onOpenProjectHealthFile={onOpenProjectHealthFile} onComponentSuggestion={onComponentSuggestion} onSubmit={onSubmit} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<PanelTabPanel>
  <ExpandableCompletionCard />
  <ExpandableCompletionCard />
  <PanelCard />
  <PanelCard>
    <PropertiesForm />
    <AddPropertyForm />
    <StatusMessage />
  </PanelCard>
</PanelTabPanel>
```
<!-- /id:example -->
<!-- odm:example-hash:33825dce69cecd4c249a2efe035f4cbe41632a01f218bc0e521d758bd5863c00 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useActivityPanelAnimation`, `state.properties?.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:0f46b5c732f4b03f2bc4cd11fc32e82d3a9645ff5813a9947f4b4a41986549e0 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `./useActivityPanelAnimation`, `./layout/PanelTabPanel`, `../dashboardLoading`, `./display/ExpandableCompletionCard`, `./display/StatusMessage`, `./display/CompletionSummary`, `./display/HealthSummary`, `./layout/PanelCard`, `./forms/PropertiesForm`, `./forms/AddPropertyForm`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:be86a46fba384296494e776fce6b1893d01d9f0f8ece43e8abeb5701135cc33a -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJBY3Rpdml0eVBhbmVsXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTMzN2I4MzM5Yzk1MjZiMTk4MDQ5Y2QwZTAwOGJlNDdiMGJiNmViYWExOTY1ZThkMDAxZWRhYjRiNTQ3MjAyNiIsInNlbGVjdGVkIjoiOTMzN2I4MzM5Yzk1MjZiMTk4MDQ5Y2QwZTAwOGJlNDdiMGJiNmViYWExOTY1ZThkMDAxZWRhYjRiNTQ3MjAyNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYmI3MmU0N2MyMTI2NGQxMTIzNTM4Yjg2ZTVjMmZhOTM4OWIxZTQ5YzA5YzdiMjIwMjE4MmExZGI3MGIxYjBjZiIsInNlbGVjdGVkIjoiYmI3MmU0N2MyMTI2NGQxMTIzNTM4Yjg2ZTVjMmZhOTM4OWIxZTQ5YzA5YzdiMjIwMjE4MmExZGI3MGIxYjBjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBY3Rpdml0eVBhbmVsXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBY3Rpdml0eVBhbmVsXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJhYmNlNGNiNjljZThiZWJiMGY0Yzk4Nzg3MzAwYzVkMDY3YmE4NTlkODc3ZmY3NDE4MWZhYTYwOTAyN2FmNTM2Iiwic2VsZWN0ZWQiOiJhYmNlNGNiNjljZThiZWJiMGY0Yzk4Nzg3MzAwYzVkMDY3YmE4NTlkODc3ZmY3NDE4MWZhYTYwOTAyN2FmNTM2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBY3Rpdml0eVBhbmVsXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImZlMjlmMGI5MzRlMWQ0ODBhZTc1YjEwMWVmYzc1M2RlOGI5OGVlZDhmNDRjYmVkNTlhODRlZjI0OWFlNDA1YWMiLCJzZWxlY3RlZCI6ImZlMjlmMGI5MzRlMWQ0ODBhZTc1YjEwMWVmYzc1M2RlOGI5OGVlZDhmNDRjYmVkNTlhODRlZjI0OWFlNDA1YWMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBY3Rpdml0eVBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMzgyNWRjZTY5Y2VjZDRjMjQ5YTJlZmUwMzVmNGNiZTQxNjMyYTAxZjIxOGJjMGU1MjFkNzU4YmQ1ODYzYzAwIiwic2VsZWN0ZWQiOiIzMzgyNWRjZTY5Y2VjZDRjMjQ5YTJlZmUwMzVmNGNiZTQxNjMyYTAxZjIxOGJjMGU1MjFkNzU4YmQ1ODYzYzAwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjBmNDZiNWM3MzJmNGIwM2YyYmM0Y2QxMWZjMzJlODJkM2E5NjQ1ZmY1ODEzYTk5NDdmNGI0YTQxOTg2NTQ5ZTAiLCJzZWxlY3RlZCI6IjBmNDZiNWM3MzJmNGIwM2YyYmM0Y2QxMWZjMzJlODJkM2E5NjQ1ZmY1ODEzYTk5NDdmNGI0YTQxOTg2NTQ5ZTAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJBY3Rpdml0eVBhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiQWN0aXZpdHlQYW5lbFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYmU4NmE0NmZiYTM4NDI5NjQ5NGU3NzZmY2U2YjE4OTNkMDFkOWYwZjhlY2U0M2U4YWJlYjU3MDExMzVjYzMzYSIsInNlbGVjdGVkIjoiYmU4NmE0NmZiYTM4NDI5NjQ5NGU3NzZmY2U2YjE4OTNkMDFkOWYwZjhlY2U0M2U4YWJlYjU3MDExMzVjYzMzYSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkFjdGl2aXR5UGFuZWxcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
