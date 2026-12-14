---
fileName: "[SettingsPanel.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/SettingsPanel.tsx)"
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
# SettingsPanel
---
<!-- id:functionDescription -->
Renders grouped dashboard settings and scheduler analysis controls.
<!-- /id:functionDescription -->
<!-- odm:description-hash:c6f4cefd6848a02437aa491856c83203b1e29a6ddd72e2c5d5761a5bd0f387e2 -->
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
<!-- id:propsTable.onBack -->
<tr>
<!-- id:propsTable.onBack.name -->
<td style="vertical-align: middle;"><code>onBack</code></td>
<!-- /id:propsTable.onBack.name -->
<!-- id:propsTable.onBack.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onBack.type -->
<!-- id:propsTable.onBack.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onBack.req -->
<!-- id:propsTable.onBack.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onBack.default -->
<!-- id:propsTable.onBack.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onBack.desciption -->
</tr>
<!-- /id:propsTable.onBack -->
<!-- id:propsTable.loading -->
<tr>
<!-- id:propsTable.loading.name -->
<td style="vertical-align: middle;"><code>loading</code></td>
<!-- /id:propsTable.loading.name -->
<!-- id:propsTable.loading.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.loading.type -->
<!-- id:propsTable.loading.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.loading.req -->
<!-- id:propsTable.loading.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.loading.default -->
<!-- id:propsTable.loading.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.loading.desciption -->
</tr>
<!-- /id:propsTable.loading -->
<!-- id:propsTable.pendingSettings -->
<tr>
<!-- id:propsTable.pendingSettings.name -->
<td style="vertical-align: middle;"><code>pendingSettings</code></td>
<!-- /id:propsTable.pendingSettings.name -->
<!-- id:propsTable.pendingSettings.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.pendingSettings.type -->
<!-- id:propsTable.pendingSettings.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.pendingSettings.req -->
<!-- id:propsTable.pendingSettings.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.pendingSettings.default -->
<!-- id:propsTable.pendingSettings.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.pendingSettings.desciption -->
</tr>
<!-- /id:propsTable.pendingSettings -->
<!-- id:propsTable.pendingBrowses -->
<tr>
<!-- id:propsTable.pendingBrowses.name -->
<td style="vertical-align: middle;"><code>pendingBrowses</code></td>
<!-- /id:propsTable.pendingBrowses.name -->
<!-- id:propsTable.pendingBrowses.type -->
<td style="vertical-align: middle; text-align: center;"><code>Set<string></code></td>
<!-- /id:propsTable.pendingBrowses.type -->
<!-- id:propsTable.pendingBrowses.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.pendingBrowses.req -->
<!-- id:propsTable.pendingBrowses.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.pendingBrowses.default -->
<!-- id:propsTable.pendingBrowses.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.pendingBrowses.desciption -->
</tr>
<!-- /id:propsTable.pendingBrowses -->
<!-- id:propsTable.settingStatuses -->
<tr>
<!-- id:propsTable.settingStatuses.name -->
<td style="vertical-align: middle;"><code>settingStatuses</code></td>
<!-- /id:propsTable.settingStatuses.name -->
<!-- id:propsTable.settingStatuses.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, SettingStatus></code></td>
<!-- /id:propsTable.settingStatuses.type -->
<!-- id:propsTable.settingStatuses.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.settingStatuses.req -->
<!-- id:propsTable.settingStatuses.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.settingStatuses.default -->
<!-- id:propsTable.settingStatuses.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.settingStatuses.desciption -->
</tr>
<!-- /id:propsTable.settingStatuses -->
<!-- id:propsTable.onSaveSetting -->
<tr>
<!-- id:propsTable.onSaveSetting.name -->
<td style="vertical-align: middle;"><code>onSaveSetting</code></td>
<!-- /id:propsTable.onSaveSetting.name -->
<!-- id:propsTable.onSaveSetting.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, value: unknown) => void</code></td>
<!-- /id:propsTable.onSaveSetting.type -->
<!-- id:propsTable.onSaveSetting.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSaveSetting.req -->
<!-- id:propsTable.onSaveSetting.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSaveSetting.default -->
<!-- id:propsTable.onSaveSetting.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSaveSetting.desciption -->
</tr>
<!-- /id:propsTable.onSaveSetting -->
<!-- id:propsTable.onBrowseDirectory -->
<tr>
<!-- id:propsTable.onBrowseDirectory.name -->
<td style="vertical-align: middle;"><code>onBrowseDirectory</code></td>
<!-- /id:propsTable.onBrowseDirectory.name -->
<!-- id:propsTable.onBrowseDirectory.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, i?: number, expectedRoot?: string) => void</code></td>
<!-- /id:propsTable.onBrowseDirectory.type -->
<!-- id:propsTable.onBrowseDirectory.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onBrowseDirectory.req -->
<!-- id:propsTable.onBrowseDirectory.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onBrowseDirectory.default -->
<!-- id:propsTable.onBrowseDirectory.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onBrowseDirectory.desciption -->
</tr>
<!-- /id:propsTable.onBrowseDirectory -->
<!-- id:propsTable.onSettingDirty -->
<tr>
<!-- id:propsTable.onSettingDirty.name -->
<td style="vertical-align: middle;"><code>onSettingDirty</code></td>
<!-- /id:propsTable.onSettingDirty.name -->
<!-- id:propsTable.onSettingDirty.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string) => void</code></td>
<!-- /id:propsTable.onSettingDirty.type -->
<!-- id:propsTable.onSettingDirty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSettingDirty.req -->
<!-- id:propsTable.onSettingDirty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSettingDirty.default -->
<!-- id:propsTable.onSettingDirty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSettingDirty.desciption -->
</tr>
<!-- /id:propsTable.onSettingDirty -->
<!-- id:propsTable.onSettingClean -->
<tr>
<!-- id:propsTable.onSettingClean.name -->
<td style="vertical-align: middle;"><code>onSettingClean</code></td>
<!-- /id:propsTable.onSettingClean.name -->
<!-- id:propsTable.onSettingClean.type -->
<td style="vertical-align: middle; text-align: center;"><code>((key: string) => void) | undefined</code></td>
<!-- /id:propsTable.onSettingClean.type -->
<!-- id:propsTable.onSettingClean.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onSettingClean.req -->
<!-- id:propsTable.onSettingClean.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSettingClean.default -->
<!-- id:propsTable.onSettingClean.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSettingClean.desciption -->
</tr>
<!-- /id:propsTable.onSettingClean -->
<!-- id:propsTable.analyzingScheduler -->
<tr>
<!-- id:propsTable.analyzingScheduler.name -->
<td style="vertical-align: middle;"><code>analyzingScheduler</code></td>
<!-- /id:propsTable.analyzingScheduler.name -->
<!-- id:propsTable.analyzingScheduler.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.analyzingScheduler.type -->
<!-- id:propsTable.analyzingScheduler.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.analyzingScheduler.req -->
<!-- id:propsTable.analyzingScheduler.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.analyzingScheduler.default -->
<!-- id:propsTable.analyzingScheduler.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.analyzingScheduler.desciption -->
</tr>
<!-- /id:propsTable.analyzingScheduler -->
<!-- id:propsTable.schedulerAnalysisError -->
<tr>
<!-- id:propsTable.schedulerAnalysisError.name -->
<td style="vertical-align: middle;"><code>schedulerAnalysisError</code></td>
<!-- /id:propsTable.schedulerAnalysisError.name -->
<!-- id:propsTable.schedulerAnalysisError.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.schedulerAnalysisError.type -->
<!-- id:propsTable.schedulerAnalysisError.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.schedulerAnalysisError.req -->
<!-- id:propsTable.schedulerAnalysisError.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.schedulerAnalysisError.default -->
<!-- id:propsTable.schedulerAnalysisError.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.schedulerAnalysisError.desciption -->
</tr>
<!-- /id:propsTable.schedulerAnalysisError -->
<!-- id:propsTable.onAnalyzeScheduler -->
<tr>
<!-- id:propsTable.onAnalyzeScheduler.name -->
<td style="vertical-align: middle;"><code>onAnalyzeScheduler</code></td>
<!-- /id:propsTable.onAnalyzeScheduler.name -->
<!-- id:propsTable.onAnalyzeScheduler.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onAnalyzeScheduler.type -->
<!-- id:propsTable.onAnalyzeScheduler.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onAnalyzeScheduler.req -->
<!-- id:propsTable.onAnalyzeScheduler.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onAnalyzeScheduler.default -->
<!-- id:propsTable.onAnalyzeScheduler.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onAnalyzeScheduler.desciption -->
</tr>
<!-- /id:propsTable.onAnalyzeScheduler -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The settings panel.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:b4ac1392d909f9d444d896d6840663d46fcd12b27d7163c3d2ffa84b425c1fd2 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
<SettingsPanel state={state} hidden={hidden} onBack={onBack} loading={loading} pendingSettings={pendingSettings} pendingBrowses={pendingBrowses} settingStatuses={settingStatuses} onSaveSetting={onSaveSetting} onBrowseDirectory={onBrowseDirectory} onSettingDirty={onSettingDirty} onSettingClean={onSettingClean} analyzingScheduler={analyzingScheduler} schedulerAnalysisError={schedulerAnalysisError} onAnalyzeScheduler={onAnalyzeScheduler} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<SettingEditor />
```
<!-- /id:example -->
<!-- odm:example-hash:8f190e436acac16fceeecde30c6675b407671a007e3646cfe0fc6db0796dd149 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `state.settingGroups.flatMap`, `settings.find`, `Array.isArray`, `roots.filter`, `Object.keys`, `isRecord`, `state.settingGroups.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:8118700389c69e7df663cbd638f8153ebfed493a5af08af1da227c3456c169bd -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../../config/frameworkRegistry`, `./forms/SettingEditor`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:788d1d4e4516dc2e84bcb444db0810713a34e50d4a71279a667f5e7b5d18dc16 -->

### Bugs
<!-- odm:function-bugs:eb55f6a4d86df6734fdd608d83b80ef77b48f7867912f0a656251d39e8d7e678 -->
- [ ] The scheduler analysis button may not reflect the correct state if \`analyzingScheduler\` changes rapidly.
<!-- /odm:function-bugs -->


---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJTZXR0aW5nc1BhbmVsXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMjAwZTNlNDdmYjFiNWU3NzdiMTQzOWVkMmMwOTNmZDdlZjUzNWQ2YjliMWNhMWRlYWJhMDE0MDZiZDYwM2RmZSIsInNlbGVjdGVkIjoiMjAwZTNlNDdmYjFiNWU3NzdiMTQzOWVkMmMwOTNmZDdlZjUzNWQ2YjliMWNhMWRlYWJhMDE0MDZiZDYwM2RmZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYzZmNGNlZmQ2ODQ4YTAyNDM3YWE0OTE4NTZjODMyMDNiMWUyOWE2ZGRkNzJlMmM1ZDU3NjFhNWJkMGYzODdlMiIsInNlbGVjdGVkIjoiYzZmNGNlZmQ2ODQ4YTAyNDM3YWE0OTE4NTZjODMyMDNiMWUyOWE2ZGRkNzJlMmM1ZDU3NjFhNWJkMGYzODdlMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJTZXR0aW5nc1BhbmVsXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJTZXR0aW5nc1BhbmVsXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwN2MxY2U1OTVjNDJiYTRjMTY1MDJjMjI2NzJhOGRkM2YwOWI2YWQyMDhmMTQyNTQ2NmQxZGIzYzc5NjEyNTZlIiwic2VsZWN0ZWQiOiIwN2MxY2U1OTVjNDJiYTRjMTY1MDJjMjI2NzJhOGRkM2YwOWI2YWQyMDhmMTQyNTQ2NmQxZGIzYzc5NjEyNTZlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJTZXR0aW5nc1BhbmVsXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6ImI0YWMxMzkyZDkwOWY5ZDQ0NGQ4OTZkNjg0MDY2M2Q0NmZjZDEyYjI3ZDcxNjNjM2QyZmZhODRiNDI1YzFmZDIiLCJzZWxlY3RlZCI6ImI0YWMxMzkyZDkwOWY5ZDQ0NGQ4OTZkNjg0MDY2M2Q0NmZjZDEyYjI3ZDcxNjNjM2QyZmZhODRiNDI1YzFmZDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJTZXR0aW5nc1BhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4ZjE5MGU0MzZhY2FjMTZmY2VlZWNkZTMwYzY2NzViNDA3NjcxYTAwN2UzNjQ2Y2ZlMGZjNmRiMDc5NmRkMTQ5Iiwic2VsZWN0ZWQiOiI4ZjE5MGU0MzZhY2FjMTZmY2VlZWNkZTMwYzY2NzViNDA3NjcxYTAwN2UzNjQ2Y2ZlMGZjNmRiMDc5NmRkMTQ5IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6IjgxMTg3MDAzODljNjllN2RmNjYzY2JkNjM4ZjgxNTNlYmZlZDQ5M2E1YWYwOGFmMWRhMjI3YzM0NTZjMTY5YmQiLCJzZWxlY3RlZCI6IjgxMTg3MDAzODljNjllN2RmNjYzY2JkNjM4ZjgxNTNlYmZlZDQ5M2E1YWYwOGFmMWRhMjI3YzM0NTZjMTY5YmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJTZXR0aW5nc1BhbmVsXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiU2V0dGluZ3NQYW5lbFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNzg4ZDFkNGU0NTE2ZGMyZTg0YmNiNDQ0ZGIwODEwNzEzYTM0ZTUwZDRhNzEyNzlhNjY3ZjVlN2I1ZDE4ZGMxNiIsInNlbGVjdGVkIjoiNzg4ZDFkNGU0NTE2ZGMyZTg0YmNiNDQ0ZGIwODEwNzEzYTM0ZTUwZDRhNzEyNzlhNjY3ZjVlN2I1ZDE4ZGMxNiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlNldHRpbmdzUGFuZWxcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5Iiwic2VsZWN0ZWQiOiI2Njc1ZjA5ZDQ4MGIwOGRkNzJmZjkyY2VlN2UwZDJmZmIzMThhMzg3MmY3NjlmNDU1OWY1MDk1NzMyZjI0MGI5IiwiY29uZmlybWVkIjp0cnVlfX0 -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlLCJ0b2RvVGFza3MiOlsiLSBbIF0gUHJvcHMgYW5kIHN1cHBvcnRlZCBjaGlsZHJlbiBhcmUgdHlwZWQgd2l0aG91dCBsZWFraW5nIGludmFsaWQgYXR0cmlidXRlcyBpbnRvIHRoZSBET00uIiwiLSBbIF0gTmF0aXZlIEhUTUwgc2VtYW50aWNzIGFyZSB1c2VkIGJlZm9yZSBhZGRpbmcgY3VzdG9tIEFSSUEgcm9sZXMuIiwiLSBbIF0gQ29udHJvbGxlZCB2YWx1ZXMgYW5kIGluaXRpYWwvZGVmYXVsdCB2YWx1ZXMgYXJlIG5vdCBtaXhlZCB1bmludGVudGlvbmFsbHkuIiwiLSBbIF0gUmVuZGVyIHJlbWFpbnMgcHVyZTsgZWZmZWN0cyBjbGVhbiB1cCBsaXN0ZW5lcnMsIHRpbWVycywgYW5kIGFzeW5jIHdvcmsuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIG5vdCBhY2Nlc3NlZCBkdXJpbmcgc2VydmVyIHJlbmRlci4iLCItIFsgXSBJRHMgYW5kIGluaXRpYWwgY29udGVudCByZW1haW4gY29uc2lzdGVudCBhY3Jvc3Mgc2VydmVyIHJlbmRlciBhbmQgaHlkcmF0aW9uLiIsIi0gWyBdIFJhdyBIVE1MIGlzIGF2b2lkZWQgb3Igc2FuaXRpemVkIHRocm91Z2ggYSB0cnVzdGVkLCBkb2N1bWVudGVkIGJvdW5kYXJ5LiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIEludGVyYWN0aXZlIGVsZW1lbnRzIGhhdmUgbmFtZXMsIGtleWJvYXJkIHN1cHBvcnQsIHZpc2libGUgZm9jdXMsIGFuZCBhcHByb3ByaWF0ZSBzdGF0ZS4iLCItIFsgXSBMaW5rcyBuYXZpZ2F0ZSBhbmQgYnV0dG9ucyBwZXJmb3JtIGFjdGlvbnM7IGZvcm0gYnV0dG9uIHR5cGVzIGFyZSBpbnRlbnRpb25hbC4iLCItIFsgXSBMb2FkaW5nLCBlbXB0eSwgZXJyb3IsIGFuZCBkaXNhYmxlZCBzdGF0ZXMgYXJlIGNoZWNrZWQgb25seSBpZiBpbXBsZW1lbnRlZC4iLCItIFsgXSBab29tLCBuYXJyb3cgdmlld3BvcnRzLCBsb25nIGNvbnRlbnQsIHRoZW1lcywgYW5kIHJlZHVjZWQgbW90aW9uIHJlbWFpbiB1c2FibGUuIiwiLSBbIF0gRXZlbnQvcmVmIGZvcndhcmRpbmcgcHJlc2VydmVzIGNvbnN1bWVyIGJlaGF2aW9yIGFuZCBkb2N1bWVudGVkIGNvbXBvc2l0aW9uLiIsIi0gWyBdIE1lbW9pemF0aW9uIGFuZCBleHBlbnNpdmUgcmVuZGVyaW5nIG9wdGltaXphdGlvbnMgYXJlIGJhc2VkIG9uIGV2aWRlbmNlLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIzLiBWZXJpZmljYXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIyOWEzZmI4OGE2OTQxZGUyZGYwNGE5NWIyOThmYTE2MmM1YTZmNjVlOTljYWJkZjgzYWVhZTllZWE2ODM0NTgxIiwiYW1iaWd1b3VzIjpmYWxzZSwidG9kb1Rhc2tzIjpbIi0gWyBdIFJlYWN0IFRlc3RpbmcgTGlicmFyeSB0ZXN0cyBleGVyY2lzZSByZW5kZXJlZCByb2xlcywgY29udGVudCwgYW5kIHVzZXItdmlzaWJsZSBvdXRjb21lcy4iLCItIFsgXSBCcm93c2VyIGNoZWNrcyBjb3ZlciBsYXlvdXQsIGZvY3VzLCBrZXlib2FyZCBpbnB1dCwgYW5kIGh5ZHJhdGlvbiB3aGVyZSByZWxldmFudC4iLCItIFsgXSBFeGFtcGxlcyBzaG93IHN1cHBvcnRlZCB2YXJpYW50cyBhbmQgc3RhdGUgb3duZXJzaGlwLiJdfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiJSZW5kZXJpbmcgYW5kIGludGVyYWN0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiOWUzNDAyOGZiYWI5NmZiMzcyZjRiYzMwZDExNDE5NWQxOWEyZDMzM2FmNTcwZTM2ZTA3MmY2ZmRhZTg2ODJlOCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBSZW5kZXJpbmcgcmVtYWlucyBwdXJlIGFuZCBlZmZlY3RzIGNsZWFuIHVwIHRoZWlyIHdvcmsgd2hlcmUgYXBwbGljYWJsZS4iLCItIFsgXSBIb29rcyBmb2xsb3cgdGhlIFJ1bGVzIG9mIEhvb2tzIHdoZXJlIHVzZWQuIiwiLSBbIF0gQnJvd3Nlci1vbmx5IEFQSXMgYXJlIGFjY2Vzc2VkIG9ubHkgaW4gYSBjb21wYXRpYmxlIHJ1bnRpbWUuIiwiLSBbIF0gSW50ZXJhY3RpdmUgY29udGVudCBoYXMgYXBwcm9wcmlhdGUgc2VtYW50aWNzLCBhY2Nlc3NpYmxlIG5hbWVzLCBhbmQga2V5Ym9hcmQgYmVoYXZpb3IuIiwiLSBbIF0gVGVzdHMgY292ZXIgdXNlci12aXNpYmxlIGJlaGF2aW9yIGFuZCBsaWZlY3ljbGUgY2hhbmdlcyB3aGVyZSByZWxldmFudC4iXX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2UsInRvZG9UYXNrcyI6WyItIFsgXSBTb2x2ZXMgYSBjbGVhcmx5IGRlZmluZWQgdXNlciBvciBwcm9kdWN0IG5lZWQuIiwiLSBbIF0gSGFzIGEgZm9jdXNlZCByZXNwb25zaWJpbGl0eTsgdW5yZWxhdGVkIGJlaGF2aW9yIGxpdmVzIGVsc2V3aGVyZS4iLCItIFsgXSBBUEkgaXMgdW5kZXJzdGFuZGFibGUgYW5kIGFwcHJvcHJpYXRlbHkgc21hbGwuIiwiLSBbIF0gTmFtZXMgZGVzY3JpYmUgaW50ZW50LCBhbmQgcmVxdWlyZWQsIG9wdGlvbmFsLCBhbmQgbXV0dWFsbHkgZXhjbHVzaXZlIGlucHV0cyBhcmUgY2xlYXIuIiwiLSBbIF0gVGhlIHB1YmxpYyBBUEkgYXZvaWRzIGV4cG9zaW5nIGludGVybmFsIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gRGVmYXVsdHMgYXJlIGludGVudGlvbmFsIGFuZCBkb2N1bWVudGVkLiIsIi0gWyBdIFB1YmxpYyB0eXBlcyBhcmUgZXhwb3J0ZWQgd2hlcmUgY29uc3VtZXJzIG5lZWQgdGhlbS4iLCItIFsgXSBUeXBlcyByZWplY3QgaW52YWxpZCBjb21iaW5hdGlvbnMgd2hlcmUgcHJhY3RpY2FsLiIsIi0gWyBdIE5vIHVubmVjZXNzYXJ5IGBhbnlgOyBleHRlcm5hbCBkYXRhIGlzIHZhbGlkYXRlZCBhdCB0aGUgYm91bmRhcnkuIiwiLSBbIF0gQXZvaWRzIHVubmVjZXNzYXJ5IGRlcGVuZGVuY2llcyBhbmQgYWJzdHJhY3Rpb25zLiIsIi0gWyBdIE5vIGF2b2lkYWJsZSBkdXBsaWNhdGlvbiBvciBvdmVyZW5naW5lZXJpbmcuIiwiLSBbIF0gRG9lcyBub3Qgc2lsZW50bHkgc3dhbGxvdyBlcnJvcnMgdGhhdCBuZWVkIHRvIGJlIGhhbmRsZWQuIiwiLSBbIF0gSW52YWxpZCwgbWlzc2luZywgZGVsYXllZCwgb3IgdW5hdmFpbGFibGUgaW5wdXRzIGFuZCByZWNvdmVyYWJsZSBmYWlsdXJlcyBoYXZlIGRlZmluZWQgb3V0Y29tZXMsIGluY2x1ZGluZyB1bmF2YWlsYWJsZSBwZXJtaXNzaW9ucyBvciBuZXR3b3JrIGFjY2VzcyB3aGVyZSByZWxldmFudC4iLCItIFsgXSBSZXBlYXRlZCBhY3Rpb25zIGFuZCBjb25jdXJyZW50IHdvcmsgYXJlIGhhbmRsZWQgc2FmZWx5IHdoZXJlIGFwcGxpY2FibGUuIiwiLSBbIF0gTG9ncyB1c2VmdWwgZGlhZ25vc3RpYyBpbmZvcm1hdGlvbiB3aXRob3V0IGxlYWtpbmcgc2Vuc2l0aXZlIGRhdGEuIiwiLSBbIF0gQ2xlYW5zIHVwIHN1YnNjcmlwdGlvbnMsIHRpbWVycywgbGlzdGVuZXJzLCBhbmQgYXN5bmMgd29yay4iLCItIFsgXSBTdGFsZSBhc3luY2hyb25vdXMgcmVzdWx0cyBjYW5ub3QgdXBkYXRlIGludmFsaWQgb3IgdW5tb3VudGVkIHN0YXRlLiIsIi0gWyBdIEFueSBvcHRpbWl6YXRpb24gaXMgYmFzZWQgb24gZXZpZGVuY2UsIG5vdCBhc3N1bXB0aW9uLiIsIi0gWyBdIFBlcmZvcm1hbmNlIGlzIGFjY2VwdGFibGUgZm9yIHRoZSBpbnRlbmRlZCB1c2UuIiwiLSBbIF0gVGVzdHMgY292ZXIgaW1wb3J0YW50IGJlaGF2aW9yLCBpbmNsdWRpbmcgcmVwZWF0ZWQgYWN0aW9ucyB3aGVyZSByZWxldmFudCwgbm90IGp1c3QgaW1wbGVtZW50YXRpb24uIiwiLSBbIF0gTW9ja3MgZXh0ZXJuYWwgZGVwZW5kZW5jaWVzIGF0IGEgY2xlYXIgYm91bmRhcnkuIiwiLSBbIF0gVXNlcyB1c2VyLWZhY2luZyBxdWVyaWVzIHdoZXJlIHBvc3NpYmxlLiIsIi0gWyBdIEF2b2lkcyB0ZXN0aW5nIGludGVybmFsIHN0YXRlIG9yIGltcGxlbWVudGF0aW9uIGRldGFpbHMuIiwiLSBbIF0gTmFtaW5nIGFuZCBmaWxlIG9yZ2FuaXphdGlvbiBmb2xsb3cgcHJvamVjdCBjb252ZW50aW9ucy4iLCItIFsgXSBObyBkZWFkIGNvZGUsIGRlYnVnIGxvZ2dpbmcsIG9yIHVucmVsYXRlZCBjaGFuZ2VzLiIsIi0gWyBdIEltcGxlbWVudGF0aW9uIGlzIGNvbXBsZXRlIGFuZCByZXZpZXdlZC4iLCItIFsgXSBUeXBlIGNoZWNraW5nLCBsaW50aW5nLCBhbmQgcmVsZXZhbnQgdGVzdHMgcGFzcy4iLCItIFsgXSBEb2N1bWVudGF0aW9uIGlzIGN1cnJlbnQuIiwiLSBbIF0gUmVxdWlyZW1lbnRzLCByZWxldmFudCBzdGF0ZXMsIGNhbGxiYWNrcywgYW5kIGVkZ2UgY2FzZXMgYXJlIGRvY3VtZW50ZWQgd2l0aCBleGFtcGxlcyB3aGVyZSB1c2VmdWwuIiwiLSBbIF0gRG9jdW1lbnRzIHJlcXVpcmVkIHNldHVwLCBkZXBlbmRlbmNpZXMsIGFuZCBwbGF0Zm9ybSBsaW1pdGF0aW9ucy4iLCItIFsgXSBJbmNsdWRlcyBtaWdyYXRpb24gbm90ZXMgaWYgdGhlIEFQSSBjaGFuZ2VzLiIsIi0gWyBdIENoYW5nZXMgYXJlIGNvbXBhdGlibGUgd2l0aCB0aGUgcHJvamVjdOKAmXMgcmVsZWFzZSBwcm9jZXNzLiJdfV19 -->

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
