---
fileName: "[DirectorySettingEditor.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/DirectorySettingEditor.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
---
# DirectorySettingEditor
---
<!-- id:functionDescription -->
Renders a directory setting with browse and list controls.
<!-- /id:functionDescription -->
<!-- odm:description-hash:28734a9ae380ab265a3433fb368436afe5e12788032fe95af777ed33b948555a -->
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
<!-- id:propsTable.setting -->
<tr>
<!-- id:propsTable.setting.name -->
<td style="vertical-align: middle;"><code>setting</code></td>
<!-- /id:propsTable.setting.name -->
<!-- id:propsTable.setting.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelSettingField</code></td>
<!-- /id:propsTable.setting.type -->
<!-- id:propsTable.setting.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.setting.req -->
<!-- id:propsTable.setting.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.setting.default -->
<!-- id:propsTable.setting.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.setting.desciption -->
</tr>
<!-- /id:propsTable.setting -->
<!-- id:propsTable.value -->
<tr>
<!-- id:propsTable.value.name -->
<td style="vertical-align: middle;"><code>value</code></td>
<!-- /id:propsTable.value.name -->
<!-- id:propsTable.value.type -->
<td style="vertical-align: middle; text-align: center;"><code>unknown</code></td>
<!-- /id:propsTable.value.type -->
<!-- id:propsTable.value.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.value.req -->
<!-- id:propsTable.value.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.value.default -->
<!-- id:propsTable.value.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.value.desciption -->
</tr>
<!-- /id:propsTable.value -->
<!-- id:propsTable.items -->
<tr>
<!-- id:propsTable.items.name -->
<td style="vertical-align: middle;"><code>items</code></td>
<!-- /id:propsTable.items.name -->
<!-- id:propsTable.items.type -->
<td style="vertical-align: middle; text-align: center;"><code>string[]</code></td>
<!-- /id:propsTable.items.type -->
<!-- id:propsTable.items.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.items.req -->
<!-- id:propsTable.items.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.items.default -->
<!-- id:propsTable.items.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.items.desciption -->
</tr>
<!-- /id:propsTable.items -->
<!-- id:propsTable.disabled -->
<tr>
<!-- id:propsTable.disabled.name -->
<td style="vertical-align: middle;"><code>disabled</code></td>
<!-- /id:propsTable.disabled.name -->
<!-- id:propsTable.disabled.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.disabled.type -->
<!-- id:propsTable.disabled.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.disabled.req -->
<!-- id:propsTable.disabled.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.disabled.default -->
<!-- id:propsTable.disabled.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.disabled.desciption -->
</tr>
<!-- /id:propsTable.disabled -->
<!-- id:propsTable.onBrowse -->
<tr>
<!-- id:propsTable.onBrowse.name -->
<td style="vertical-align: middle;"><code>onBrowse</code></td>
<!-- /id:propsTable.onBrowse.name -->
<!-- id:propsTable.onBrowse.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, index?: number, expectedRoot?: string) => void</code></td>
<!-- /id:propsTable.onBrowse.type -->
<!-- id:propsTable.onBrowse.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onBrowse.req -->
<!-- id:propsTable.onBrowse.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onBrowse.default -->
<!-- id:propsTable.onBrowse.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onBrowse.desciption -->
</tr>
<!-- /id:propsTable.onBrowse -->
<!-- id:propsTable.onCommit -->
<tr>
<!-- id:propsTable.onCommit.name -->
<td style="vertical-align: middle;"><code>onCommit</code></td>
<!-- /id:propsTable.onCommit.name -->
<!-- id:propsTable.onCommit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(value: unknown) => void</code></td>
<!-- /id:propsTable.onCommit.type -->
<!-- id:propsTable.onCommit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onCommit.req -->
<!-- id:propsTable.onCommit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onCommit.default -->
<!-- id:propsTable.onCommit.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onCommit.desciption -->
</tr>
<!-- /id:propsTable.onCommit -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The directory setting editor.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:24c4d1df2525c24b3ecb261b8a11ee0ab179ad65fd6064c453e5cba2044a2192 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { setting: PanelSettingField; value: unknown; items: string[]; disabled: boolean; onBrowse(key: string, index?: number, expectedRoot?: string): void; onCommit(value: unknown): void; } (required) - The directory editor properties.
<DirectorySettingEditor setting={setting} value={value} items={items} disabled={disabled} onBrowse={onBrowse} onCommit={onCommit} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<FolderIcon />
<FolderIcon />
```
<!-- /id:example -->
<!-- odm:example-hash:f3133406323f8492eeec5dc71b1f22770f12e35ac285aa24834b84edce6f0813 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `String`, `items.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:bb0a746510584057222664ab1b4a589f74bca611f260c036a82af13315d9998c -->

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

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiZGJlN2FjNTEwNzdhOTNmZTk5NTlhYmI5N2E4ZDhmY2Y3ZTg1ODk3Mzg0YzJmODM1ZjgzNzhiZDgwYTVlOTE0ZiIsInNlbGVjdGVkIjoiZGJlN2FjNTEwNzdhOTNmZTk5NTlhYmI5N2E4ZDhmY2Y3ZTg1ODk3Mzg0YzJmODM1ZjgzNzhiZDgwYTVlOTE0ZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiMjg3MzRhOWFlMzgwYWIyNjVhMzQzM2ZiMzY4NDM2YWZlNWUxMjc4ODAzMmZlOTVhZjc3N2VkMzNiOTQ4NTU1YSIsInNlbGVjdGVkIjoiMjg3MzRhOWFlMzgwYWIyNjVhMzQzM2ZiMzY4NDM2YWZlNWUxMjc4ODAzMmZlOTVhZjc3N2VkMzNiOTQ4NTU1YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwN2UxMDJhYmZiMTBmZmZkMGRjMDE1ZTI2MGRiNTFiYWY3MzNhMzg4MmI4MzRiMzQ1NjVmZWU1ZTE3MjA0YmI2Iiwic2VsZWN0ZWQiOiIwN2UxMDJhYmZiMTBmZmZkMGRjMDE1ZTI2MGRiNTFiYWY3MzNhMzg4MmI4MzRiMzQ1NjVmZWU1ZTE3MjA0YmI2IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjI0YzRkMWRmMjUyNWMyNGIzZWNiMjYxYjhhMTFlZTBhYjE3OWFkNjVmZDYwNjRjNDUzZTVjYmEyMDQ0YTIxOTIiLCJzZWxlY3RlZCI6IjI0YzRkMWRmMjUyNWMyNGIzZWNiMjYxYjhhMTFlZTBhYjE3OWFkNjVmZDYwNjRjNDUzZTVjYmEyMDQ0YTIxOTIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmMzEzMzQwNjMyM2Y4NDkyZWVlYzVkYzcxYjFmMjI3NzBmMTJlMzVhYzI4NWFhMjQ4MzRiODRlZGNlNmYwODEzIiwic2VsZWN0ZWQiOiJmMzEzMzQwNjMyM2Y4NDkyZWVlYzVkYzcxYjFmMjI3NzBmMTJlMzVhYzI4NWFhMjQ4MzRiODRlZGNlNmYwODEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImJiMGE3NDY1MTA1ODQwNTcyMjI2NjRhYjFiNGE1ODlmNzRiY2E2MTFmMjYwYzAzNmE4MmFmMTMzMTVkOTk5OGMiLCJzZWxlY3RlZCI6ImJiMGE3NDY1MTA1ODQwNTcyMjI2NjRhYjFiNGE1ODlmNzRiY2E2MTFmMjYwYzAzNmE4MmFmMTMzMTVkOTk5OGMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJEaXJlY3RvcnlTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiRGlyZWN0b3J5U2V0dGluZ0VkaXRvclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIkRpcmVjdG9yeVNldHRpbmdFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
