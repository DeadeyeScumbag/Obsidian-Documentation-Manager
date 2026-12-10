---
fileName: "[TextListEditor.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/TextListEditor.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[DocPropsEditor](src/views/components/forms/DocPropsEditor.md)"
  - "[SettingEditor](src/views/components/forms/SettingEditor.md)"
---
# TextListEditor
---
<!-- id:functionDescription -->
Renders an editable list of typed scalar values.
<!-- /id:functionDescription -->
<!-- odm:description-hash:b0765425f5719d05952aa89d873b1104fc00d83859caac037dbf945e9ebd8c58 -->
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
<!-- id:propsTable.label -->
<tr>
<!-- id:propsTable.label.name -->
<td style="vertical-align: middle;"><code>label</code></td>
<!-- /id:propsTable.label.name -->
<!-- id:propsTable.label.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.label.type -->
<!-- id:propsTable.label.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.label.req -->
<!-- id:propsTable.label.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.label.default -->
<!-- id:propsTable.label.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.label.desciption -->
</tr>
<!-- /id:propsTable.label -->
<!-- id:propsTable.items -->
<tr>
<!-- id:propsTable.items.name -->
<td style="vertical-align: middle;"><code>items</code></td>
<!-- /id:propsTable.items.name -->
<!-- id:propsTable.items.type -->
<td style="vertical-align: middle; text-align: center;"><code>DocPropertyScalar[]</code></td>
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
<!-- id:propsTable.valueType -->
<tr>
<!-- id:propsTable.valueType.name -->
<td style="vertical-align: middle;"><code>valueType</code></td>
<!-- /id:propsTable.valueType.name -->
<!-- id:propsTable.valueType.type -->
<td style="vertical-align: middle; text-align: center;"><code>ValueType</code></td>
<!-- /id:propsTable.valueType.type -->
<!-- id:propsTable.valueType.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.valueType.req -->
<!-- id:propsTable.valueType.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.valueType.default -->
<!-- id:propsTable.valueType.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.valueType.desciption -->
</tr>
<!-- /id:propsTable.valueType -->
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
<td style="vertical-align: middle; text-align: center;"><code>(items: DocPropertyScalar[]) => string | undefined</code></td>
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
<!-- id:propsTable.onDirty -->
<tr>
<!-- id:propsTable.onDirty.name -->
<td style="vertical-align: middle;"><code>onDirty</code></td>
<!-- /id:propsTable.onDirty.name -->
<!-- id:propsTable.onDirty.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onDirty.type -->
<!-- id:propsTable.onDirty.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onDirty.req -->
<!-- id:propsTable.onDirty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onDirty.default -->
<!-- id:propsTable.onDirty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onDirty.desciption -->
</tr>
<!-- /id:propsTable.onDirty -->
<!-- id:propsTable.onCancel -->
<tr>
<!-- id:propsTable.onCancel.name -->
<td style="vertical-align: middle;"><code>onCancel</code></td>
<!-- /id:propsTable.onCancel.name -->
<!-- id:propsTable.onCancel.type -->
<td style="vertical-align: middle; text-align: center;"><code>(() => void) | undefined</code></td>
<!-- /id:propsTable.onCancel.type -->
<!-- id:propsTable.onCancel.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onCancel.req -->
<!-- id:propsTable.onCancel.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onCancel.default -->
<!-- id:propsTable.onCancel.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onCancel.desciption -->
</tr>
<!-- /id:propsTable.onCancel -->
<!-- id:propsTable.onEditingChange -->
<tr>
<!-- id:propsTable.onEditingChange.name -->
<td style="vertical-align: middle;"><code>onEditingChange</code></td>
<!-- /id:propsTable.onEditingChange.name -->
<!-- id:propsTable.onEditingChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>((editing: boolean) => void) | undefined</code></td>
<!-- /id:propsTable.onEditingChange.type -->
<!-- id:propsTable.onEditingChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onEditingChange.req -->
<!-- id:propsTable.onEditingChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onEditingChange.default -->
<!-- id:propsTable.onEditingChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onEditingChange.desciption -->
</tr>
<!-- /id:propsTable.onEditingChange -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The editable list.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:06c9d561818f2a48070a8d288dd8d9261dc671cfb83065ab446792dda5946684 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: TextListEditorProps (required) - The list editor properties.
<TextListEditor label={label} items={items} valueType={valueType} disabled={disabled} onChange={onChange} onDirty={onDirty} onCancel={onCancel} onEditingChange={onEditingChange} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<EditIcon />
```
<!-- /id:example -->
<!-- odm:example-hash:622d3581dffdd1e9d13af919f4b88fa44f59e6a47c133f1f8f825e9d4e437ec4 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `useState`, `(editing?.isNew ? [...items, ""] : items).map`, `Boolean`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:2c955c6ad9f1de444be0a508f8d1caaaa9097dcc2bc4e5c0ef6d3b21428dfb83 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `react`, `../display/EditIcon`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:543d4d1cfffceadd9658a560c60a48ea86c64a7ebf1df33aab8f716c0614f417 -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJUZXh0TGlzdEVkaXRvclwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjJkMzJjNTcwMzZlYjcwNTdkZTI3OTA4MTI4NDYwNDY4YjJmODY5NzdjODJjMzJiNGNkOGZmOGU2YWJmYjNhOGYiLCJzZWxlY3RlZCI6IjJkMzJjNTcwMzZlYjcwNTdkZTI3OTA4MTI4NDYwNDY4YjJmODY5NzdjODJjMzJiNGNkOGZmOGU2YWJmYjNhOGYiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiJiMDc2NTQyNWY1NzE5ZDA1OTUyYWE4OWQ4NzNiMTEwNGZjMDBkODM4NTljYWFjMDM3ZGJmOTQ1ZTllYmQ4YzU4Iiwic2VsZWN0ZWQiOiJiMDc2NTQyNWY1NzE5ZDA1OTUyYWE4OWQ4NzNiMTEwNGZjMDBkODM4NTljYWFjMDM3ZGJmOTQ1ZTllYmQ4YzU4IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2YWFmMmNmMWYzNDdkNDdkYzJiMWIxNGNkZWQwYjY4ZTA2ZGNjYzZmZDY1NzMyYzc5NDYwOTQwODIxZmU1NDVmIiwic2VsZWN0ZWQiOiI2YWFmMmNmMWYzNDdkNDdkYzJiMWIxNGNkZWQwYjY4ZTA2ZGNjYzZmZDY1NzMyYzc5NDYwOTQwODIxZmU1NDVmIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiIwNmM5ZDU2MTgxOGYyYTQ4MDcwYThkMjg4ZGQ4ZDkyNjFkYzY3MWNmYjgzMDY1YWI0NDY3OTJkZGE1OTQ2Njg0Iiwic2VsZWN0ZWQiOiIwNmM5ZDU2MTgxOGYyYTQ4MDcwYThkMjg4ZGQ4ZDkyNjFkYzY3MWNmYjgzMDY1YWI0NDY3OTJkZGE1OTQ2Njg0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiI2MjJkMzU4MWRmZmRkMWU5ZDEzYWY5MTlmNGI4OGZhNDRmNTllNmE0N2MxMzNmMWY4ZjgyNWU5ZDRlNDM3ZWM0Iiwic2VsZWN0ZWQiOiI2MjJkMzU4MWRmZmRkMWU5ZDEzYWY5MTlmNGI4OGZhNDRmNTllNmE0N2MxMzNmMWY4ZjgyNWU5ZDRlNDM3ZWM0IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiVGV4dExpc3RFZGl0b3JcIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMmM5NTVjNmFkOWYxZGU0NDRiZTBhNTA4ZjhkMWNhYWFhOTA5N2RjYzJiYzRlNWMwZWY2ZDNiMjE0MjhkZmI4MyIsInNlbGVjdGVkIjoiMmM5NTVjNmFkOWYxZGU0NDRiZTBhNTA4ZjhkMWNhYWFhOTA5N2RjYzJiYzRlNWMwZWY2ZDNiMjE0MjhkZmI4MyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlRleHRMaXN0RWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlRleHRMaXN0RWRpdG9yXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlRleHRMaXN0RWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJUZXh0TGlzdEVkaXRvclwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiNTQzZDRkMWNmZmZjZWFkZDk2NThhNTYwYzYwYTQ4ZWE4NmM2NGE3ZWJmMWRmMzNhYWI4ZjcxNmMwNjE0ZjQxNyIsInNlbGVjdGVkIjoiNTQzZDRkMWNmZmZjZWFkZDk2NThhNTYwYzYwYTQ4ZWE4NmM2NGE3ZWJmMWRmMzNhYWI4ZjcxNmMwNjE0ZjQxNyIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlRleHRMaXN0RWRpdG9yXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
