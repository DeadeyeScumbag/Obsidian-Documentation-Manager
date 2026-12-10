---
fileName: "[NumberSettingEditor.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/NumberSettingEditor.tsx)"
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
# NumberSettingEditor
---
<!-- id:functionDescription -->
Renders a numeric setting editor with a slider or increment controls.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a5fb89e7dd6a85979ec1fcaf174e8540a3777b7b572a50ee6fe9e787d6ae3ecf -->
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
<!-- id:propsTable.onChange -->
<tr>
<!-- id:propsTable.onChange.name -->
<td style="vertical-align: middle;"><code>onChange</code></td>
<!-- /id:propsTable.onChange.name -->
<!-- id:propsTable.onChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(value: string) => void</code></td>
<!-- /id:propsTable.onChange.type -->
<!-- id:propsTable.onChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onChange.req -->
<!-- id:propsTable.onChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onChange.default -->
<!-- id:propsTable.onChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onChange.desciption -->
</tr>
<!-- /id:propsTable.onChange -->
<!-- id:propsTable.onSaveDraft -->
<tr>
<!-- id:propsTable.onSaveDraft.name -->
<td style="vertical-align: middle;"><code>onSaveDraft</code></td>
<!-- /id:propsTable.onSaveDraft.name -->
<!-- id:propsTable.onSaveDraft.type -->
<td style="vertical-align: middle; text-align: center;"><code>(value: string) => void</code></td>
<!-- /id:propsTable.onSaveDraft.type -->
<!-- id:propsTable.onSaveDraft.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSaveDraft.req -->
<!-- id:propsTable.onSaveDraft.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSaveDraft.default -->
<!-- id:propsTable.onSaveDraft.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSaveDraft.desciption -->
</tr>
<!-- /id:propsTable.onSaveDraft -->
<!-- id:propsTable.onCommit -->
<tr>
<!-- id:propsTable.onCommit.name -->
<td style="vertical-align: middle;"><code>onCommit</code></td>
<!-- /id:propsTable.onCommit.name -->
<!-- id:propsTable.onCommit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(value: number) => void</code></td>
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
The numeric setting editor.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:2d47da694cc39125d764812c7843ae0eac51346766f83498b5df3e6e1839dbfd -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: { setting: PanelSettingField; value: unknown; disabled: boolean; onChange(value: string): void; onSaveDraft(value: string): void; onCommit(value: number): void; } (required) - The numeric editor properties.
<NumberSettingEditor setting={setting} value={value} disabled={disabled} onChange={onChange} onSaveDraft={onSaveDraft} onCommit={onCommit} />;
```
<!-- /id:example -->
<!-- odm:example-hash:03923b83de41aff479c47ef604f739d6ffc9118c97c49c6f9f42b415ee013d25 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `Number`, `Number.isFinite`, `Math.min`, `Math.max`, `String`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:a6a083973f9c071e556d86620592619a2e6194aa2e561c3f1dbca69363acadf2 -->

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

<!-- odm:generated-baseline:eyJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6c3RhcnRcIl0iOnsiZ2VuZXJhdGVkIjoiMGE5ZWJhNzM0MjY5NTk0YTkzMmUyNGI1MmEwMzljNTQzOThjYWQyZmM2N2JhZDg3OGQxMDRmNjk3MTQ3MjRjOCIsInNlbGVjdGVkIjoiMGE5ZWJhNzM0MjY5NTk0YTkzMmUyNGI1MmEwMzljNTQzOThjYWQyZmM2N2JhZDg3OGQxMDRmNjk3MTQ3MjRjOCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uRGVzY3JpcHRpb25cIl0iOnsiZ2VuZXJhdGVkIjoiYTVmYjg5ZTdkZDZhODU5NzllYzFmY2FmMTc0ZTg1NDBhMzc3N2I3YjU3MmE1MGVlNmZlOWU3ODdkNmFlM2VjZiIsInNlbGVjdGVkIjoiYTVmYjg5ZTdkZDZhODU5NzllYzFmY2FmMTc0ZTg1NDBhMzc3N2I3YjU3MmE1MGVlNmZlOWU3ODdkNmFlM2VjZiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJkOTM0NGU4NjVlZTE2MDRmYzA0NTY0NzdmYzRmNzdlMDhkNDFiNTc4ZDdiMTEyYzljNGZmODk2Mzc5ZDY1MTBkIiwic2VsZWN0ZWQiOiJkOTM0NGU4NjVlZTE2MDRmYzA0NTY0NzdmYzRmNzdlMDhkNDFiNTc4ZDdiMTEyYzljNGZmODk2Mzc5ZDY1MTBkIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OnByb3BzVGFibGVcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcInJldHVybnNcIl0iOnsiZ2VuZXJhdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsInNlbGVjdGVkIjoiMGI5NTYyNWRmZWZmNzMwMjQyZjRmMjE5MzNkNTBkZGI2YWJjMjljN2Q4OWM5ZTg3OTM3YWEwZmJmYTY2OTMxMyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6IjJkNDdkYTY5NGNjMzkxMjVkNzY0ODEyYzc4NDNhZTBlYWM1MTM0Njc2NmY4MzQ5OGI1ZGYzZTZlMTgzOWRiZmQiLCJzZWxlY3RlZCI6IjJkNDdkYTY5NGNjMzkxMjVkNzY0ODEyYzc4NDNhZTBlYWM1MTM0Njc2NmY4MzQ5OGI1ZGYzZTZlMTgzOWRiZmQiLCJjb25maXJtZWQiOnRydWV9LCJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMzkyM2I4M2RlNDFhZmY0NzljNDdlZjYwNGY3MzlkNmZmYzkxMThjOTdjNDljNmY5ZjQyYjQxNWVlMDEzZDI1Iiwic2VsZWN0ZWQiOiIwMzkyM2I4M2RlNDFhZmY0NzljNDdlZjYwNGY3MzlkNmZmYzkxMThjOTdjNDljNmY5ZjQyYjQxNWVlMDEzZDI1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OmV4YW1wbGVcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uLXNpZGVFZmZlY3RzXCJdIjp7ImdlbmVyYXRlZCI6ImE2YTA4Mzk3M2Y5YzA3MWU1NTZkODY2MjA1OTI2MTlhMmU2MTk0YWEyZTU2MWMzZjFkYmNhNjkzNjNhY2FkZjIiLCJzZWxlY3RlZCI6ImE2YTA4Mzk3M2Y5YzA3MWU1NTZkODY2MjA1OTI2MTlhMmU2MTk0YWEyZTU2MWMzZjFkYmNhNjkzNjNhY2FkZjIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJOdW1iZXJTZXR0aW5nRWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwibGF5b3V0OmZ1bmN0aW9uLWZhaWx1cmVCZWhhdmlvclwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiTnVtYmVyU2V0dGluZ0VkaXRvclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIk51bWJlclNldHRpbmdFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1lbnZpcm9ubWVudFwiXSI6eyJnZW5lcmF0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwic2VsZWN0ZWQiOiI5N2ZhMjgyYTQ1OTQ2MDhmYjBjNDhlYzA3OTcyZjI1ZTY0ZTA5YzgxYmFlZmQ5YmUxMDEyNTljZjAwNDE3YzZmIiwiY29uZmlybWVkIjp0cnVlfX0 -->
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
